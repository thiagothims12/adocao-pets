export type ConnectionInterestType =
  | 'adotar'
  | 'lar_temporario'
  | 'voluntariado'
  | 'doacao';

export type ConnectionStatus = 'pendente' | 'aceita' | 'recusada';

export interface ConnectionTargetPreview {
  shelterId: string | null;
  shelterName: string | null;
  shelterCity: string | null;
  animalId: string | null;
  animalName: string | null;
}

export interface ConnectionItem {
  id: string;
  direction: 'sent' | 'received';
  status: ConnectionStatus;
  interestType: ConnectionInterestType;
  interestLabel: string;
  message: string;
  isAdultConfirmed: boolean;
  createdAt: string;
  seekerId: string;
  seekerName: string;
  seekerCity: string;
  shelterId: string;
  shelterName: string;
  shelterCity: string;
  animalId: string | null;
  animalName: string | null;
  unlockedContact: {
    email: string;
    whatsapp: string;
  } | null;
}

export const INTEREST_TYPE_OPTIONS: Array<{
  value: ConnectionInterestType;
  label: string;
}> = [
  { value: 'adotar', label: 'Adoção responsável' },
  { value: 'lar_temporario', label: 'Lar temporário' },
  { value: 'voluntariado', label: 'Voluntariado' },
  { value: 'doacao', label: 'Doação de itens' },
];

export const INTEREST_LABELS: Record<ConnectionInterestType, string> = {
  adotar: 'Adoção',
  lar_temporario: 'Lar temporário',
  voluntariado: 'Voluntariado',
  doacao: 'Doação',
};

export const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export function getSupabaseConfig(): { url: string; anonKey: string } | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim();

  if (!url || !anonKey) {
    return null;
  }

  return {
    url: url.replace(/\/+$/, ''),
    anonKey,
  };
}

export function isValidInterestType(value: unknown): value is ConnectionInterestType {
  return (
    value === 'adotar' ||
    value === 'lar_temporario' ||
    value === 'voluntariado' ||
    value === 'doacao'
  );
}

function tryParseAccessTokenFromCookieValue(rawValue: string): string | null {
  const decoded = decodeURIComponent(rawValue).trim();
  const normalized = decoded.startsWith('base64-')
    ? Buffer.from(decoded.slice('base64-'.length), 'base64').toString('utf8')
    : decoded;

  if (normalized.startsWith('{') || normalized.startsWith('[')) {
    try {
      const parsed = JSON.parse(normalized) as unknown;
      if (Array.isArray(parsed) && typeof parsed[0] === 'string') {
        return parsed[0];
      }
      if (
        parsed &&
        typeof parsed === 'object' &&
        'access_token' in parsed &&
        typeof (parsed as { access_token?: unknown }).access_token === 'string'
      ) {
        return (parsed as { access_token: string }).access_token;
      }
    } catch {
      return null;
    }
  }

  return normalized.split('.').length === 3 ? normalized : null;
}

/**
 * Extrai o token JWT de sessão do Supabase a partir do header Authorization
 * ou de cookies padrão (`sb-access-token` / `sb-*-auth-token`).
 */
export function extractAccessTokenFromHeaders(
  authorizationHeader: string | null,
  cookiesList: Array<{ name: string; value: string }>
): string | null {
  if (authorizationHeader?.toLowerCase().startsWith('bearer ')) {
    const token = authorizationHeader.slice(7).trim();
    if (token) return token;
  }

  const directToken = cookiesList.find((cookie) => cookie.name === 'sb-access-token');
  if (directToken?.value) {
    const parsed = tryParseAccessTokenFromCookieValue(directToken.value);
    if (parsed) return parsed;
  }

  const authCookie = cookiesList.find((cookie) => /^sb-.*-auth-token$/i.test(cookie.name));
  if (authCookie?.value) {
    const parsed = tryParseAccessTokenFromCookieValue(authCookie.value);
    if (parsed) return parsed;
  }

  return null;
}

/**
 * Busca nomes públicos de um abrigo e/ou animal recebidos via query params (?abrigo=&animal=).
 */
export async function fetchConnectionTargetPreview(
  shelterIdParam: string,
  animalIdParam: string
): Promise<ConnectionTargetPreview> {
  const shelterId = UUID_REGEX.test(shelterIdParam) ? shelterIdParam : null;
  const animalId = UUID_REGEX.test(animalIdParam) ? animalIdParam : null;
  const config = getSupabaseConfig();

  if (!config || (!shelterId && !animalId)) {
    return {
      shelterId,
      shelterName: null,
      shelterCity: null,
      animalId,
      animalName: null,
    };
  }

  let resolvedShelterId = shelterId;
  let animalName: string | null = null;

  if (animalId) {
    try {
      const animalRes = await fetch(
        `${config.url}/rest/v1/animals?select=id,name,shelter_id&id=eq.${encodeURIComponent(animalId)}&limit=1`,
        {
          headers: {
            apikey: config.anonKey,
            Authorization: `Bearer ${config.anonKey}`,
          },
          cache: 'no-store',
        }
      );
      if (animalRes.ok) {
        const rows = (await animalRes.json()) as Array<{
          id: string;
          name: string;
          shelter_id: string;
        }>;
        if (rows[0]) {
          animalName = rows[0].name;
          resolvedShelterId = resolvedShelterId ?? rows[0].shelter_id;
        }
      }
    } catch {
      // Fallback silencioso: mantém apenas o ID informado
    }
  }

  let shelterName: string | null = null;
  let shelterCity: string | null = null;

  if (resolvedShelterId) {
    try {
      const profileRes = await fetch(
        `${config.url}/rest/v1/profiles?select=full_name,city,state&id=eq.${encodeURIComponent(resolvedShelterId)}&account_type=eq.shelter&limit=1`,
        {
          headers: {
            apikey: config.anonKey,
            Authorization: `Bearer ${config.anonKey}`,
          },
          cache: 'no-store',
        }
      );
      if (profileRes.ok) {
        const rows = (await profileRes.json()) as Array<{
          full_name: string | null;
          city: string | null;
          state: string | null;
        }>;
        if (rows[0]) {
          shelterName = rows[0].full_name?.trim() || null;
          const city = rows[0].city?.trim() || '';
          const state = rows[0].state?.trim() || '';
          shelterCity = [city, state].filter(Boolean).join(' — ') || null;
        }
      }
    } catch {
      // Fallback silencioso
    }
  }

  return {
    shelterId: resolvedShelterId,
    shelterName,
    shelterCity,
    animalId,
    animalName,
  };
}
