export type ShelterNeedKey = 'adotantes' | 'lar_temporario' | 'voluntarios' | 'doacoes';

export interface ShelterNeedMeta {
  key: ShelterNeedKey;
  label: string;
  variant: 'primary' | 'teal' | 'neutral';
}

export const SHELTER_NEEDS_META: Record<ShelterNeedKey, ShelterNeedMeta> = {
  adotantes: { key: 'adotantes', label: 'Adotantes', variant: 'primary' },
  lar_temporario: { key: 'lar_temporario', label: 'Lar temporário', variant: 'teal' },
  voluntarios: { key: 'voluntarios', label: 'Voluntários', variant: 'teal' },
  doacoes: { key: 'doacoes', label: 'Doações', variant: 'neutral' },
};

export const SHELTER_NEED_OPTIONS: ShelterNeedMeta[] = [
  SHELTER_NEEDS_META.adotantes,
  SHELTER_NEEDS_META.lar_temporario,
  SHELTER_NEEDS_META.voluntarios,
  SHELTER_NEEDS_META.doacoes,
];

export interface ShelterListItem {
  id: string;
  name: string;
  city: string;
  state: string;
  neighborhood: string;
  bio: string;
  description: string;
  capacity: number | null;
  needs: ShelterNeedKey[];
  availableAnimalsCount: number;
}

export interface ShelterAnimalItem {
  id: string;
  name: string;
  speciesLabel: string;
  sizeLabel: string;
  ageLabel: string;
  healthLabels: string[];
  photoUrl: string | null;
  photoAlt: string;
}

export interface ShelterDetail extends ShelterListItem {
  animals: ShelterAnimalItem[];
}

export type SheltersListResult =
  | { status: 'ready'; shelters: ShelterListItem[]; configured: true }
  | { status: 'empty'; shelters: []; configured: boolean }
  | { status: 'error'; shelters: []; configured: true; errorMessage: string };

export type ShelterDetailResult =
  | { status: 'ready'; shelter: ShelterDetail }
  | { status: 'not_found' }
  | { status: 'unconfigured' }
  | { status: 'error'; errorMessage: string };

interface RawProfileRow {
  full_name: string | null;
  city: string | null;
  state: string | null;
  bio: string | null;
}

interface RawPhotoRow {
  url: string;
  alt_text: string;
  position: number;
}

interface RawAnimalSummaryRow {
  id: string;
  status: string;
  is_free: boolean;
}

interface RawAnimalFullRow {
  id: string;
  name: string;
  species: string;
  size: string;
  age_label: string | null;
  health_tags: string[] | null;
  status: string;
  is_free: boolean;
  animal_photos: RawPhotoRow[] | null;
}

interface RawShelterListRow {
  profile_id: string;
  neighborhood: string | null;
  capacity: number | null;
  needs: string[] | null;
  description: string | null;
  profiles: RawProfileRow | RawProfileRow[] | null;
  animals: RawAnimalSummaryRow[] | null;
}

interface RawShelterDetailRow {
  profile_id: string;
  neighborhood: string | null;
  capacity: number | null;
  needs: string[] | null;
  description: string | null;
  profiles: RawProfileRow | RawProfileRow[] | null;
  animals: RawAnimalFullRow[] | null;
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

const HEALTH_TAG_LABELS: Record<string, string> = {
  vacinado: 'Vacinado',
  castrado: 'Castrado',
  vermifugado: 'Vermifugado',
  fiv_felv_negativo: 'FIV/FeLV negativo',
  docil: 'Dócil',
};

const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function unwrapSingle<T>(value: T | T[] | null | undefined): T | null {
  if (!value) return null;
  return Array.isArray(value) ? (value[0] ?? null) : value;
}

function normalizeNeeds(rawNeeds: string[] | null | undefined): ShelterNeedKey[] {
  if (!Array.isArray(rawNeeds)) return [];
  const validKeys = new Set<ShelterNeedKey>([
    'adotantes',
    'lar_temporario',
    'voluntarios',
    'doacoes',
  ]);
  return rawNeeds.filter((item): item is ShelterNeedKey =>
    validKeys.has(item as ShelterNeedKey)
  );
}

export function formatShelterLocation(shelter: {
  neighborhood: string;
  city: string;
  state: string;
}): string {
  const cityUf = shelter.state ? `${shelter.city} - ${shelter.state}` : shelter.city;
  if (shelter.neighborhood && cityUf) {
    return `${shelter.neighborhood}, ${cityUf}`;
  }
  return cityUf || shelter.neighborhood || 'Localização não informada';
}

export function formatCityUf(city: string, state: string): string {
  if (city && state) return `${city} - ${state}`;
  return city || 'Cidade não informada';
}

/**
 * Busca a lista pública de abrigos cadastrados no Supabase (REST/RLS).
 * Nunca retorna endereço completo ou dados privados de contato.
 */
export async function fetchSheltersList(): Promise<SheltersListResult> {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim();

  if (!supabaseUrl || !supabaseAnonKey) {
    return { status: 'empty', shelters: [], configured: false };
  }

  const baseUrl = supabaseUrl.replace(/\/+$/, '');
  const selectQuery = [
    'profile_id',
    'neighborhood',
    'capacity',
    'needs',
    'description',
    'profiles(full_name,city,state,bio)',
    'animals(id,status,is_free)',
  ].join(',');

  const endpoint =
    `${baseUrl}/rest/v1/shelters` +
    `?select=${encodeURIComponent(selectQuery)}` +
    `&order=created_at.asc`;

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
        shelters: [],
        configured: true,
        errorMessage: 'Não foi possível carregar os abrigos parceiros agora.',
      };
    }

    const rows = (await response.json()) as RawShelterListRow[];
    if (!Array.isArray(rows) || rows.length === 0) {
      return { status: 'empty', shelters: [], configured: true };
    }

    const shelters: ShelterListItem[] = rows.map((row) => {
      const profile = unwrapSingle(row.profiles);
      const availableCount = (row.animals ?? []).filter(
        (animal) => animal.status === 'disponivel' && animal.is_free !== false
      ).length;

      return {
        id: row.profile_id,
        name: profile?.full_name?.trim() || 'Abrigo parceiro',
        city: profile?.city?.trim() || '',
        state: profile?.state?.trim().toUpperCase() || '',
        neighborhood: row.neighborhood?.trim() || '',
        bio: profile?.bio?.trim() || '',
        description: row.description?.trim() || '',
        capacity: row.capacity ?? null,
        needs: normalizeNeeds(row.needs),
        availableAnimalsCount: availableCount,
      };
    });

    return { status: 'ready', shelters, configured: true };
  } catch {
    return {
      status: 'error',
      shelters: [],
      configured: true,
      errorMessage: 'Erro de conexão ao buscar os abrigos. Tente novamente em instantes.',
    };
  }
}

/**
 * Busca o perfil público de um abrigo específico e os animais disponíveis vinculados a ele.
 * Privacidade: exibe apenas bairro e cidade; contato completo só é liberado em /conexoes após aceite.
 */
export async function fetchShelterById(id: string): Promise<ShelterDetailResult> {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim();

  if (!supabaseUrl || !supabaseAnonKey) {
    return { status: 'unconfigured' };
  }

  if (!UUID_REGEX.test(id)) {
    return { status: 'not_found' };
  }

  const baseUrl = supabaseUrl.replace(/\/+$/, '');
  const selectQuery = [
    'profile_id',
    'neighborhood',
    'capacity',
    'needs',
    'description',
    'profiles(full_name,city,state,bio)',
    'animals(id,name,species,size,age_label,health_tags,status,is_free,animal_photos(url,alt_text,position))',
  ].join(',');

  const endpoint =
    `${baseUrl}/rest/v1/shelters` +
    `?profile_id=eq.${encodeURIComponent(id)}` +
    `&select=${encodeURIComponent(selectQuery)}` +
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
        errorMessage: 'Não foi possível carregar os dados deste abrigo agora.',
      };
    }

    const rows = (await response.json()) as RawShelterDetailRow[];
    const row = Array.isArray(rows) ? rows[0] : undefined;

    if (!row) {
      return { status: 'not_found' };
    }

    const profile = unwrapSingle(row.profiles);
    const availableAnimals: ShelterAnimalItem[] = (row.animals ?? [])
      .filter((animal) => animal.status === 'disponivel' && animal.is_free !== false)
      .map((animal) => {
        const photos = [...(animal.animal_photos ?? [])].sort(
          (a, b) => a.position - b.position
        );
        const cover = photos[0] ?? null;
        const speciesLabel = SPECIES_LABELS[animal.species] ?? 'Pet';
        const sizeLabel = SIZE_LABELS[animal.size] ?? 'Porte não informado';
        const healthLabels = (animal.health_tags ?? []).map(
          (tag) => HEALTH_TAG_LABELS[tag] ?? tag
        );

        return {
          id: animal.id,
          name: animal.name,
          speciesLabel,
          sizeLabel,
          ageLabel: animal.age_label?.trim() || 'Idade não informada',
          healthLabels,
          photoUrl: cover?.url ?? null,
          photoAlt:
            cover?.alt_text?.trim() ||
            `Foto de ${animal.name}, ${speciesLabel.toLowerCase()} de porte ${sizeLabel.toLowerCase()} disponível para adoção`,
        };
      });

    return {
      status: 'ready',
      shelter: {
        id: row.profile_id,
        name: profile?.full_name?.trim() || 'Abrigo parceiro',
        city: profile?.city?.trim() || '',
        state: profile?.state?.trim().toUpperCase() || '',
        neighborhood: row.neighborhood?.trim() || '',
        bio: profile?.bio?.trim() || '',
        description: row.description?.trim() || '',
        capacity: row.capacity ?? null,
        needs: normalizeNeeds(row.needs),
        availableAnimalsCount: availableAnimals.length,
        animals: availableAnimals,
      },
    };
  } catch {
    return {
      status: 'error',
      errorMessage: 'Erro de conexão ao carregar o perfil do abrigo. Tente novamente.',
    };
  }
}
