export interface SeekerProfile {
  id: string;
  fullName: string;
  initials: string;
  city: string;
  state: string;
  avatarUrl: string | null;
  bio: string;
  lookingForSpeciesLabels: string[];
  lookingForSizeLabels: string[];
  offers: Array<{ key: string; label: string }>;
  housingNotes: string;
}

export type SeekerProfileResult =
  | { status: 'ready'; profile: SeekerProfile; configured: true }
  | { status: 'not_found'; configured: boolean }
  | { status: 'error'; configured: true; errorMessage: string };

interface RawSeekerRow {
  looking_for_species: string[] | null;
  looking_for_size: string[] | null;
  offers: string[] | null;
  housing_notes: string | null;
}

interface RawProfileRow {
  id: string;
  full_name: string;
  city: string | null;
  state: string | null;
  avatar_url: string | null;
  bio: string | null;
  seekers: RawSeekerRow | RawSeekerRow[] | null;
}

const SPECIES_LABELS: Record<string, string> = {
  cachorro: 'Cão',
  gato: 'Gato',
  outro: 'Outro',
};

const SIZE_LABELS: Record<string, string> = {
  pequeno: 'Pequeno',
  medio: 'Médio',
  grande: 'Grande',
};

const OFFER_LABELS: Record<string, string> = {
  adotar: 'Adotar',
  lar_temporario: 'Lar temporário',
  voluntariado: 'Voluntariado',
  doacao: 'Doação',
};

const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function unwrapSingle<T>(value: T | T[] | null | undefined): T | null {
  if (!value) return null;
  return Array.isArray(value) ? (value[0] ?? null) : value;
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'PS';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

/**
 * Busca os dados públicos do perfil de uma pessoa (`account_type = 'seeker'`).
 * Nunca consulta `profile_contacts` para preservar a privacidade de e-mail e telefone.
 */
export async function fetchSeekerProfileById(id: string): Promise<SeekerProfileResult> {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim();

  if (!supabaseUrl || !supabaseAnonKey) {
    return { status: 'not_found', configured: false };
  }

  if (!UUID_REGEX.test(id)) {
    return { status: 'not_found', configured: true };
  }

  const baseUrl = supabaseUrl.replace(/\/+$/, '');
  const selectQuery = [
    'id',
    'full_name',
    'city',
    'state',
    'avatar_url',
    'bio',
    'seekers(looking_for_species,looking_for_size,offers,housing_notes)',
  ].join(',');

  const endpoint =
    `${baseUrl}/rest/v1/profiles` +
    `?select=${encodeURIComponent(selectQuery)}` +
    `&id=eq.${encodeURIComponent(id)}` +
    `&account_type=eq.seeker` +
    `&limit=1`;

  try {
    const response = await fetch(endpoint, {
      headers: {
        apikey: supabaseAnonKey,
        Authorization: `Bearer ${supabaseAnonKey}`,
      },
      cache: 'no-store',
    });

    if (!response.ok) {
      return {
        status: 'error',
        configured: true,
        errorMessage: 'Não foi possível carregar este perfil no momento.',
      };
    }

    const rows = (await response.json()) as RawProfileRow[];
    const row = Array.isArray(rows) ? rows[0] : undefined;
    if (!row) {
      return { status: 'not_found', configured: true };
    }

    const seeker = unwrapSingle(row.seekers);
    const fullName = row.full_name?.trim() || 'Pessoa cadastrada';

    return {
      status: 'ready',
      configured: true,
      profile: {
        id: row.id,
        fullName,
        initials: getInitials(fullName),
        city: row.city?.trim() || 'Cidade não informada',
        state: row.state?.trim() || '',
        avatarUrl: row.avatar_url?.trim() || null,
        bio: row.bio?.trim() || 'Esta pessoa ainda não adicionou uma apresentação.',
        lookingForSpeciesLabels: (seeker?.looking_for_species ?? []).map(
          (item) => SPECIES_LABELS[item] ?? item
        ),
        lookingForSizeLabels: (seeker?.looking_for_size ?? []).map(
          (item) => SIZE_LABELS[item] ?? item
        ),
        offers: (seeker?.offers ?? []).map((item) => ({
          key: item,
          label: OFFER_LABELS[item] ?? item,
        })),
        housingNotes: seeker?.housing_notes?.trim() || '',
      },
    };
  } catch {
    return {
      status: 'error',
      configured: true,
      errorMessage: 'Erro de conexão ao consultar o perfil.',
    };
  }
}
