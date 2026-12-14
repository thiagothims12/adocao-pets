export interface FeaturedAnimal {
  id: string;
  name: string;
  speciesLabel: string;
  sizeLabel: string;
  ageLabel: string;
  city: string;
  neighborhood: string;
  shelterName: string;
  photoUrl: string | null;
  photoAlt: string;
}

export type FeaturedAnimalsResult =
  | { status: 'ready'; animals: FeaturedAnimal[]; configured: true }
  | { status: 'empty'; animals: []; configured: boolean }
  | { status: 'error'; animals: []; configured: true; errorMessage: string };

interface RawPhotoRow {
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
  neighborhood: string | null;
  profiles: RawProfileRow | RawProfileRow[] | null;
}

interface RawAnimalRow {
  id: string;
  name: string;
  species: string;
  size: string;
  age_label: string | null;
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

function unwrapSingle<T>(value: T | T[] | null | undefined): T | null {
  if (!value) return null;
  return Array.isArray(value) ? (value[0] ?? null) : value;
}

function mapRawAnimal(row: RawAnimalRow): FeaturedAnimal {
  const photos = [...(row.animal_photos ?? [])].sort((a, b) => a.position - b.position);
  const coverPhoto = photos[0] ?? null;
  const shelter = unwrapSingle(row.shelters);
  const profile = unwrapSingle(shelter?.profiles);

  return {
    id: row.id,
    name: row.name,
    speciesLabel: SPECIES_LABELS[row.species] ?? 'Pet',
    sizeLabel: SIZE_LABELS[row.size] ?? 'Porte não informado',
    ageLabel: row.age_label?.trim() || 'Idade não informada',
    city: profile?.city?.trim() || 'Cidade não informada',
    neighborhood: shelter?.neighborhood?.trim() || '',
    shelterName: profile?.full_name?.trim() || 'Abrigo parceiro',
    photoUrl: coverPhoto?.url ?? null,
    photoAlt:
      coverPhoto?.alt_text?.trim() ||
      `${row.name}, ${SPECIES_LABELS[row.species] ?? 'animal'} disponível para adoção`,
  };
}

/**
 * Busca até `limit` animais disponíveis diretamente na API pública do Supabase (REST/RLS).
 * Retorna estado explícito (`ready`, `empty` ou `error`) sem lançar exceção para a UI.
 */
export async function fetchFeaturedAnimals(limit = 3): Promise<FeaturedAnimalsResult> {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim();

  if (!supabaseUrl || !supabaseAnonKey) {
    return { status: 'empty', animals: [], configured: false };
  }

  const baseUrl = supabaseUrl.replace(/\/+$/, '');
  const selectQuery = [
    'id',
    'name',
    'species',
    'size',
    'age_label',
    'animal_photos(url,alt_text,position)',
    'shelters(neighborhood,profiles(full_name,city,state))',
  ].join(',');

  const endpoint =
    `${baseUrl}/rest/v1/animals` +
    `?select=${encodeURIComponent(selectQuery)}` +
    `&status=eq.disponivel` +
    `&is_free=eq.true` +
    `&order=created_at.desc` +
    `&limit=${limit}`;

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
        animals: [],
        configured: true,
        errorMessage: 'Não foi possível carregar os animais em destaque agora.',
      };
    }

    const rows = (await response.json()) as RawAnimalRow[];
    if (!Array.isArray(rows) || rows.length === 0) {
      return { status: 'empty', animals: [], configured: true };
    }

    return {
      status: 'ready',
      animals: rows.map(mapRawAnimal),
      configured: true,
    };
  } catch {
    return {
      status: 'error',
      animals: [],
      configured: true,
      errorMessage: 'Erro de conexão ao buscar os animais disponíveis.',
    };
  }
}
