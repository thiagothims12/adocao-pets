import { NextRequest, NextResponse } from 'next/server';
import {
  extractAccessTokenFromHeaders,
  getSupabaseConfig,
  INTEREST_LABELS,
  isValidInterestType,
  UUID_REGEX,
  type ConnectionItem,
  type ConnectionStatus,
} from '@/lib/supabase/connections';

interface AuthUserResponse {
  id: string;
}

interface RawConnectionRow {
  id: string;
  seeker_id: string;
  shelter_id: string;
  animal_id: string | null;
  interest_type: 'adotar' | 'lar_temporario' | 'voluntariado' | 'doacao';
  message: string | null;
  is_adult_confirmed: boolean;
  status: ConnectionStatus;
  created_at: string;
}

interface RawProfileLookup {
  id: string;
  full_name: string | null;
  city: string | null;
  state: string | null;
}

interface RawAnimalLookup {
  id: string;
  name: string;
}

interface RawContactLookup {
  profile_id: string;
  contact_email: string | null;
  contact_whatsapp: string | null;
}

async function resolveAuthenticatedUser(
  supabaseUrl: string,
  anonKey: string,
  accessToken: string
): Promise<AuthUserResponse | null> {
  const res = await fetch(`${supabaseUrl}/auth/v1/user`, {
    headers: {
      apikey: anonKey,
      Authorization: `Bearer ${accessToken}`,
    },
    cache: 'no-store',
  });

  if (!res.ok) {
    return null;
  }

  const user = (await res.json()) as { id?: string };
  return user?.id ? { id: user.id } : null;
}

/**
 * Lista conexões do usuário autenticado (enviadas e recebidas) usando o próprio JWT,
 * garantindo que terceiros nunca tenham acesso a conexões alheias (RLS).
 */
export async function GET(request: NextRequest) {
  const config = getSupabaseConfig();
  if (!config) {
    return NextResponse.json({
      configured: false,
      authenticated: false,
      userId: null,
      connections: [] as ConnectionItem[],
    });
  }

  const accessToken = extractAccessTokenFromHeaders(
    request.headers.get('authorization'),
    request.cookies.getAll()
  );

  if (!accessToken) {
    return NextResponse.json({
      configured: true,
      authenticated: false,
      userId: null,
      connections: [] as ConnectionItem[],
    });
  }

  try {
    const user = await resolveAuthenticatedUser(config.url, config.anonKey, accessToken);
    if (!user) {
      return NextResponse.json({
        configured: true,
        authenticated: false,
        userId: null,
        connections: [] as ConnectionItem[],
      });
    }

    const authHeaders = {
      apikey: config.anonKey,
      Authorization: `Bearer ${accessToken}`,
    };

    const connectionsRes = await fetch(
      `${config.url}/rest/v1/connections?select=id,seeker_id,shelter_id,animal_id,interest_type,message,is_adult_confirmed,status,created_at&order=created_at.desc`,
      { headers: authHeaders, cache: 'no-store' }
    );

    if (!connectionsRes.ok) {
      return NextResponse.json(
        { error: 'Não foi possível carregar suas conexões no momento.' },
        { status: 502 }
      );
    }

    const rows = (await connectionsRes.json()) as RawConnectionRow[];
    if (!Array.isArray(rows) || rows.length === 0) {
      return NextResponse.json({
        configured: true,
        authenticated: true,
        userId: user.id,
        connections: [] as ConnectionItem[],
      });
    }

    const profileIds = Array.from(
      new Set(rows.flatMap((row) => [row.seeker_id, row.shelter_id]))
    );
    const animalIds = Array.from(
      new Set(rows.map((row) => row.animal_id).filter((id): id is string => Boolean(id)))
    );
    const acceptedCounterpartIds = Array.from(
      new Set(
        rows
          .filter((row) => row.status === 'aceita')
          .map((row) => (row.seeker_id === user.id ? row.shelter_id : row.seeker_id))
      )
    );

    const [profilesRes, animalsRes, contactsRes] = await Promise.all([
      fetch(
        `${config.url}/rest/v1/profiles?select=id,full_name,city,state&id=in.(${profileIds.join(',')})`,
        { headers: authHeaders, cache: 'no-store' }
      ),
      animalIds.length > 0
        ? fetch(
            `${config.url}/rest/v1/animals?select=id,name&id=in.(${animalIds.join(',')})`,
            { headers: authHeaders, cache: 'no-store' }
          )
        : Promise.resolve(null),
      acceptedCounterpartIds.length > 0
        ? fetch(
            `${config.url}/rest/v1/profile_contacts?select=profile_id,contact_email,contact_whatsapp&profile_id=in.(${acceptedCounterpartIds.join(',')})`,
            { headers: authHeaders, cache: 'no-store' }
          )
        : Promise.resolve(null),
    ]);

    const profilesMap = new Map<string, RawProfileLookup>();
    if (profilesRes.ok) {
      const profileRows = (await profilesRes.json()) as RawProfileLookup[];
      for (const item of profileRows) {
        profilesMap.set(item.id, item);
      }
    }

    const animalsMap = new Map<string, string>();
    if (animalsRes?.ok) {
      const animalRows = (await animalsRes.json()) as RawAnimalLookup[];
      for (const item of animalRows) {
        animalsMap.set(item.id, item.name);
      }
    }

    const contactsMap = new Map<string, RawContactLookup>();
    if (contactsRes?.ok) {
      const contactRows = (await contactsRes.json()) as RawContactLookup[];
      for (const item of contactRows) {
        contactsMap.set(item.profile_id, item);
      }
    }

    const items: ConnectionItem[] = rows.map((row) => {
      const isSent = row.seeker_id === user.id;
      const seeker = profilesMap.get(row.seeker_id);
      const shelter = profilesMap.get(row.shelter_id);
      const counterpartId = isSent ? row.shelter_id : row.seeker_id;
      const unlocked = row.status === 'aceita' ? contactsMap.get(counterpartId) : undefined;

      return {
        id: row.id,
        direction: isSent ? 'sent' : 'received',
        status: row.status,
        interestType: row.interest_type,
        interestLabel: INTEREST_LABELS[row.interest_type] ?? row.interest_type,
        message: row.message?.trim() || '',
        isAdultConfirmed: row.is_adult_confirmed,
        createdAt: row.created_at,
        seekerId: row.seeker_id,
        seekerName: seeker?.full_name?.trim() || 'Pessoa interessada',
        seekerCity: [seeker?.city, seeker?.state].filter(Boolean).join(' — ') || 'Cidade não informada',
        shelterId: row.shelter_id,
        shelterName: shelter?.full_name?.trim() || 'Abrigo parceiro',
        shelterCity:
          [shelter?.city, shelter?.state].filter(Boolean).join(' — ') || 'Cidade não informada',
        animalId: row.animal_id,
        animalName: row.animal_id ? (animalsMap.get(row.animal_id) ?? 'Animal selecionado') : null,
        unlockedContact:
          row.status === 'aceita' && unlocked
            ? {
                email: unlocked.contact_email?.trim() || '',
                whatsapp: unlocked.contact_whatsapp?.trim() || '',
              }
            : null,
      };
    });

    return NextResponse.json({
      configured: true,
      authenticated: true,
      userId: user.id,
      connections: items,
    });
  } catch {
    return NextResponse.json(
      { error: 'Erro de conexão ao consultar suas solicitações.' },
      { status: 500 }
    );
  }
}

/**
 * Cria uma nova solicitação de interesse em `connections` com validação no servidor
 * (exige autenticação, UUIDs válidos e confirmação de maioridade 18+).
 */
export async function POST(request: NextRequest) {
  const config = getSupabaseConfig();
  if (!config) {
    return NextResponse.json(
      { error: 'Conexão com o banco de dados ainda não configurada neste ambiente.' },
      { status: 503 }
    );
  }

  const accessToken = extractAccessTokenFromHeaders(
    request.headers.get('authorization'),
    request.cookies.getAll()
  );

  if (!accessToken) {
    return NextResponse.json(
      { error: 'Entre na sua conta antes de enviar interesse para um abrigo.' },
      { status: 401 }
    );
  }

  const user = await resolveAuthenticatedUser(config.url, config.anonKey, accessToken);
  if (!user) {
    return NextResponse.json(
      { error: 'Sua sessão expirou ou é inválida. Faça login novamente em /entrar.' },
      { status: 401 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Corpo da requisição inválido.' }, { status: 400 });
  }

  const payload = (body ?? {}) as Record<string, unknown>;
  const shelterId = typeof payload.shelterId === 'string' ? payload.shelterId.trim() : '';
  const animalIdRaw = typeof payload.animalId === 'string' ? payload.animalId.trim() : '';
  const interestType = payload.interestType;
  const isAdultConfirmed = payload.isAdultConfirmed === true;
  const message =
    typeof payload.message === 'string' ? payload.message.trim().slice(0, 500) : '';

  if (!UUID_REGEX.test(shelterId)) {
    return NextResponse.json(
      { error: 'Abrigo inválido ou não informado para enviar interesse.' },
      { status: 400 }
    );
  }

  if (animalIdRaw && !UUID_REGEX.test(animalIdRaw)) {
    return NextResponse.json({ error: 'Identificador do animal inválido.' }, { status: 400 });
  }

  if (!isValidInterestType(interestType)) {
    return NextResponse.json(
      { error: 'Selecione um tipo de interesse válido.' },
      { status: 400 }
    );
  }

  if (!isAdultConfirmed) {
    return NextResponse.json(
      { error: 'Você precisa confirmar que tem 18 anos ou mais para enviar interesse.' },
      { status: 400 }
    );
  }

  if (user.id === shelterId) {
    return NextResponse.json(
      { error: 'Você não pode enviar interesse para o seu próprio abrigo.' },
      { status: 400 }
    );
  }

  try {
    const insertRes = await fetch(`${config.url}/rest/v1/connections`, {
      method: 'POST',
      headers: {
        apikey: config.anonKey,
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
        Prefer: 'return=representation',
      },
      body: JSON.stringify({
        seeker_id: user.id,
        shelter_id: shelterId,
        animal_id: animalIdRaw || null,
        interest_type: interestType,
        message,
        is_adult_confirmed: true,
        status: 'pendente',
      }),
      cache: 'no-store',
    });

    if (!insertRes.ok) {
      const errorText = await insertRes.text();
      if (errorText.includes('connections_seeker_id_fkey')) {
        return NextResponse.json(
          {
            error:
              'Apenas contas do tipo Pessoa (com perfil salvo em /painel) podem enviar solicitações de interesse.',
          },
          { status: 400 }
        );
      }
      return NextResponse.json(
        { error: 'Não foi possível registrar seu interesse. Confira se sua conta é do tipo pessoa.' },
        { status: 400 }
      );
    }

    const createdRows = (await insertRes.json()) as RawConnectionRow[];
    return NextResponse.json(
      {
        connection: createdRows[0] ?? null,
        message: 'Interesse enviado! Seus dados de contato ficam ocultos até o abrigo aceitar.',
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: 'Erro de rede ao salvar sua solicitação de interesse.' },
      { status: 500 }
    );
  }
}

/**
 * Permite que SOMENTE o abrigo envolvido aceite ou recuse uma conexão pendente (Issue #22).
 * Ao aceitar, a política RLS de `profile_contacts` libera automaticamente o contato entre as partes.
 */
export async function PATCH(request: NextRequest) {
  const config = getSupabaseConfig();
  if (!config) {
    return NextResponse.json(
      { error: 'Conexão com o banco de dados ainda não configurada neste ambiente.' },
      { status: 503 }
    );
  }

  const accessToken = extractAccessTokenFromHeaders(
    request.headers.get('authorization'),
    request.cookies.getAll()
  );

  if (!accessToken) {
    return NextResponse.json(
      { error: 'Entre na conta do abrigo antes de responder uma solicitação.' },
      { status: 401 }
    );
  }

  const user = await resolveAuthenticatedUser(config.url, config.anonKey, accessToken);
  if (!user) {
    return NextResponse.json(
      { error: 'Sua sessão expirou ou é inválida. Faça login novamente em /entrar.' },
      { status: 401 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Corpo da requisição inválido.' }, { status: 400 });
  }

  const payload = (body ?? {}) as Record<string, unknown>;
  const connectionId =
    typeof payload.connectionId === 'string' ? payload.connectionId.trim() : '';
  const decision = payload.decision;

  if (!UUID_REGEX.test(connectionId)) {
    return NextResponse.json(
      { error: 'Identificador da conexão inválido.' },
      { status: 400 }
    );
  }

  if (decision !== 'aceita' && decision !== 'recusada') {
    return NextResponse.json(
      { error: 'Decisão inválida. Escolha aceitar ou recusar a solicitação.' },
      { status: 400 }
    );
  }

  const authHeaders = {
    apikey: config.anonKey,
    Authorization: `Bearer ${accessToken}`,
  };

  try {
    const updateRes = await fetch(
      `${config.url}/rest/v1/connections?id=eq.${encodeURIComponent(connectionId)}&shelter_id=eq.${encodeURIComponent(user.id)}&status=eq.pendente`,
      {
        method: 'PATCH',
        headers: {
          ...authHeaders,
          'Content-Type': 'application/json',
          Prefer: 'return=representation',
        },
        body: JSON.stringify({ status: decision }),
        cache: 'no-store',
      }
    );

    if (!updateRes.ok) {
      return NextResponse.json(
        { error: 'Não foi possível atualizar o status da solicitação agora.' },
        { status: 400 }
      );
    }

    const updatedRows = (await updateRes.json()) as RawConnectionRow[];
    const updated = Array.isArray(updatedRows) ? updatedRows[0] : undefined;

    if (!updated) {
      return NextResponse.json(
        {
          error:
            'Apenas o abrigo responsável por uma solicitação pendente pode aceitar ou recusar este pedido.',
        },
        { status: 403 }
      );
    }

    let unlockedContact: { email: string; whatsapp: string } | null = null;
    if (decision === 'aceita') {
      const contactRes = await fetch(
        `${config.url}/rest/v1/profile_contacts?select=profile_id,contact_email,contact_whatsapp&profile_id=eq.${encodeURIComponent(updated.seeker_id)}&limit=1`,
        { headers: authHeaders, cache: 'no-store' }
      );

      if (contactRes.ok) {
        const contactRows = (await contactRes.json()) as RawContactLookup[];
        const contact = Array.isArray(contactRows) ? contactRows[0] : undefined;
        if (contact) {
          unlockedContact = {
            email: contact.contact_email?.trim() || '',
            whatsapp: contact.contact_whatsapp?.trim() || '',
          };
        }
      }
    }

    return NextResponse.json({
      connection: updated,
      unlockedContact,
      message:
        decision === 'aceita'
          ? 'Solicitação aceita! Os dados de contato foram liberados entre as partes.'
          : 'Solicitação recusada. Nenhum dado de contato foi compartilhado.',
    });
  } catch {
    return NextResponse.json(
      { error: 'Erro de rede ao responder a solicitação.' },
      { status: 500 }
    );
  }
}
