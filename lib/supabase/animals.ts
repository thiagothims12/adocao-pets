export interface AnimalPhotoItem {
  id: string;
  url: string;
  altText: string;
  position: number;
}

export interface AnimalCardItem {
  id: string;
  shelterId: string;
  name: string;
  species: string;
  speciesLabel: string;
  size: string;
  sizeLabel: string;
  ageLabel: string;
  city: string;
  state: string;
  neighborhood: string;
  shelterName: string;
  coverPhotoUrl: string | null;
  coverPhotoAlt: string;
}

export interface AnimalDetailItem extends AnimalCardItem {
  description: string;
  healthTags: string[];
  status: 'disponivel' | 'em_processo' | 'adotado';
  statusLabel: string;
  photos: AnimalPhotoItem[];
  shelterNeedsLabels: string[];
}

export interface AnimalsFilterParams {
  city?: string;
  species?: string;
  size?: string;
}

export type AnimalsListResult =
  | {
      status: 'ready';
      animals: AnimalCardItem[];
      availableCities: string[];
      configured: true;
    }
  | {
      status: 'empty';
      animals: [];
      availableCities: string[];
      configured: boolean;
    }
  | {
      status: 'error';
      animals: [];
      availableCities: [];
      configured: true;
      errorMessage: string;
    };

export type AnimalDetailResult =
  | { status: 'ready'; animal: AnimalDetailItem; configured: true }
  | { status: 'not_found'; configured: boolean }
  | { status: 'error'; configured: true; errorMessage: string };

interface RawPhotoRow {
  id: string;
  url: string;
  alt_text: string;
  position: number;
}

interface RawProfileRow {
  full_name: string | null;
  city: string | null;
  state: string | null;
}

interface RawShelterRow {
  profile_id: string | null;
  neighborhood: string | null;
  needs: string[] | null;
  profiles: RawProfileRow | RawProfileRow[] | null;
}

interface RawAnimalRow {
  id: string;
  shelter_id: string;
  name: string;
  species: string;
  size: string;
  age_label: string | null;
  description: string | null;
  health_tags: string[] | null;
  status: string;
  animal_photos: RawPhotoRow[] | null;
  shelters: RawShelterRow | RawShelterRow[] | null;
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

const STATUS_LABELS: Record<string, string> = {
  disponivel: 'Disponível para adoção gratuita',
  em_processo: 'Em processo de adoção',
  adotado: 'Adotado',
};

const SHELTER_NEEDS_LABELS: Record<string, string> = {
  adotantes: 'adotantes',
  lar_temporario: 'lar temporário',
  voluntarios: 'voluntários',
  doacoes: 'doações',
};

const HEALTH_TAG_LABELS: Record<string, string> = {
  vacinado: 'Vacinado',
  castrado: 'Castrado',
  vermifugado: 'Vermifugado',
  fiv_felv_negativo: 'FIV/FeLV negativo',
  docil: 'Dócil',
  apartamento: 'Adapta-se a apartamento',
};

function formatHealthTag(rawTag: string): string {
  const cleaned = rawTag.trim();
  const normalized = cleaned.toLowerCase();
  if (HEALTH_TAG_LABELS[normalized]) {
    return HEALTH_TAG_LABELS[normalized];
  }
  return cleaned.replaceAll('_', ' ');
}

const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function unwrapSingle<T>(value: T | T[] | null | undefined): T | null {
  if (!value) return null;
  return Array.isArray(value) ? (value[0] ?? null) : value;
}

function getSupabaseCredentials(): { url: string; anonKey: string } | null {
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

function mapAnimalRow(row: RawAnimalRow): AnimalDetailItem {
  const sortedPhotos = [...(row.animal_photos ?? [])].sort((a, b) => a.position - b.position);
  const shelter = unwrapSingle(row.shelters);
  const profile = unwrapSingle(shelter?.profiles);
  const speciesLabel = SPECIES_LABELS[row.species] ?? 'Pet';
  const sizeLabel = SIZE_LABELS[row.size] ?? 'Porte não informado';
  const city = profile?.city?.trim() || 'Cidade não informada';
  const state = profile?.state?.trim() || '';
  const neighborhood = shelter?.neighborhood?.trim() || '';
  const shelterName = profile?.full_name?.trim() || 'Abrigo parceiro';

  const photos: AnimalPhotoItem[] = sortedPhotos.map((photo, index) => ({
    id: photo.id || `photo-${index}`,
    url: photo.url,
    altText:
      photo.alt_text?.trim() ||
      `${row.name}, ${speciesLabel.toLowerCase()} para adoção no ${shelterName}`,
    position: photo.position,
  }));

  const normalizedStatus =
    row.status === 'em_processo' || row.status === 'adotado' ? row.status : 'disponivel';

  return {
    id: row.id,
    shelterId: row.shelter_id,
    name: row.name,
    species: row.species,
    speciesLabel,
    size: row.size,
    sizeLabel,
    ageLabel: row.age_label?.trim() || 'Idade não informada',
    city,
    state,
    neighborhood,
    shelterName,
    coverPhotoUrl: photos[0]?.url ?? null,
    coverPhotoAlt:
      photos[0]?.altText ??
      `${row.name}, ${speciesLabel.toLowerCase()} disponível para adoção`,
    description: row.description?.trim() || 'O abrigo ainda não adicionou uma história detalhada.',
    healthTags: (row.health_tags ?? [])
      .filter((tag) => tag.trim().length > 0)
      .map(formatHealthTag),
    status: normalizedStatus,
    statusLabel: STATUS_LABELS[normalizedStatus] ?? STATUS_LABELS.disponivel,
    photos,
    shelterNeedsLabels: (shelter?.needs ?? []).map(
      (need) => SHELTER_NEEDS_LABELS[need] ?? need
    ),
  };
}

/**
 * Busca a lista de animais disponíveis no Supabase e aplica filtros por cidade, espécie e porte.
 */
export async function fetchAnimalsList(
  filters: AnimalsFilterParams
): Promise<AnimalsListResult> {
  const credentials = getSupabaseCredentials();
  if (!credentials) {
    return { status: 'empty', animals: [], availableCities: [], configured: false };
  }

  const selectQuery = [
    'id',
    'shelter_id',
    'name',
    'species',
    'size',
    'age_label',
    'status',
    'animal_photos(id,url,alt_text,position)',
    'shelters(profile_id,neighborhood,needs,profiles(full_name,city,state))',
  ].join(',');

  const endpoint =
    `${credentials.url}/rest/v1/animals` +
    `?select=${encodeURIComponent(selectQuery)}` +
    `&status=eq.disponivel` +
    `&is_free=eq.true` +
    `&order=created_at.desc`;

  try {
    const response = await fetch(endpoint, {
      headers: {
        apikey: credentials.anonKey,
        Authorization: `Bearer ${credentials.anonKey}`,
      },
      cache: 'no-store',
    });

    if (!response.ok) {
      return {
        status: 'error',
        animals: [],
        availableCities: [],
        configured: true,
        errorMessage: 'Não foi possível carregar a lista de animais agora.',
      };
    }

    const rows = (await response.json()) as RawAnimalRow[];
    const mapped = Array.isArray(rows) ? rows.map(mapAnimalRow) : [];

    const availableCities = Array.from(
      new Set(
        mapped
          .map((item) => item.city)
          .filter((city) => city && city !== 'Cidade não informada')
      )
    ).sort((a, b) => a.localeCompare(b, 'pt-BR'));

    const cityFilter = filters.city?.trim().toLowerCase() ?? '';
    const speciesFilter = filters.species?.trim().toLowerCase() ?? '';
    const sizeFilter = filters.size?.trim().toLowerCase() ?? '';

    const filtered = mapped.filter((animal) => {
      if (cityFilter && animal.city.toLowerCase() !== cityFilter) return false;
      if (speciesFilter && animal.species.toLowerCase() !== speciesFilter) return false;
      if (sizeFilter && animal.size.toLowerCase() !== sizeFilter) return false;
      return true;
    });

    if (filtered.length === 0) {
      return {
        status: 'empty',
        animals: [],
        availableCities,
        configured: true,
      };
    }

    return {
      status: 'ready',
      animals: filtered,
      availableCities,
      configured: true,
    };
  } catch {
    return {
      status: 'error',
      animals: [],
      availableCities: [],
      configured: true,
      errorMessage: 'Erro de conexão ao consultar os animais disponíveis.',
    };
  }
}

/**
 * Busca os detalhes completos de um animal por ID, incluindo galeria e necessidades do abrigo.
 */
export async function fetchAnimalById(id: string): Promise<AnimalDetailResult> {
  const credentials = getSupabaseCredentials();
  if (!credentials) {
    return { status: 'not_found', configured: false };
  }

  if (!UUID_REGEX.test(id)) {
    return { status: 'not_found', configured: true };
  }

  const selectQuery = [
    'id',
    'shelter_id',
    'name',
    'species',
    'size',
    'age_label',
    'description',
    'health_tags',
    'status',
    'animal_photos(id,url,alt_text,position)',
    'shelters(profile_id,neighborhood,needs,profiles(full_name,city,state))',
  ].join(',');

  const endpoint =
    `${credentials.url}/rest/v1/animals` +
    `?select=${encodeURIComponent(selectQuery)}` +
    `&id=eq.${encodeURIComponent(id)}` +
    `&is_free=eq.true` +
    `&limit=1`;

  try {
    const response = await fetch(endpoint, {
      headers: {
        apikey: credentials.anonKey,
        Authorization: `Bearer ${credentials.anonKey}`,
      },
      cache: 'no-store',
    });

    if (!response.ok) {
      return {
        status: 'error',
        configured: true,
        errorMessage: 'Não foi possível carregar a ficha deste animal no momento.',
      };
    }

    const rows = (await response.json()) as RawAnimalRow[];
    const row = Array.isArray(rows) ? rows[0] : undefined;
    if (!row) {
      return { status: 'not_found', configured: true };
    }

    return {
      status: 'ready',
      animal: mapAnimalRow(row),
      configured: true,
    };
  } catch {
    return {
      status: 'error',
      configured: true,
      errorMessage: 'Erro de conexão ao buscar os dados do animal.',
    };
  }
}
