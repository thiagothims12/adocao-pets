'use client';

import { useCallback, useEffect, useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  HeartHandshake,
  ImagePlus,
  Loader2,
  LogOut,
  PawPrint,
  ShieldCheck,
  Trash2,
  Upload,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import {
  ensureUserProfile,
  getSupabaseBrowserClient,
  isSupabaseConfigured,
  type AccountType,
} from '@/lib/supabase/browser';

const MAX_PHOTO_BYTES = 2 * 1024 * 1024; // 2 MB
const MAX_PHOTOS_PER_ANIMAL = 3;
const ALLOWED_MIME_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp']);

const BRAZIL_STATES = [
  'AC', 'AL', 'AP', 'AM', 'BA', 'CE', 'DF', 'ES', 'GO',
  'MA', 'MT', 'MS', 'MG', 'PA', 'PB', 'PR', 'PE', 'PI',
  'RJ', 'RN', 'RS', 'RO', 'RR', 'SC', 'SP', 'SE', 'TO',
] as const;

const SHELTER_NEEDS = [
  { key: 'adotantes', label: 'Adotantes' },
  { key: 'lar_temporario', label: 'Lar temporário' },
  { key: 'voluntarios', label: 'Voluntários' },
  { key: 'doacoes', label: 'Doações' },
] as const;

const SEEKER_SPECIES = [
  { key: 'cachorro', label: 'Cachorro' },
  { key: 'gato', label: 'Gato' },
  { key: 'outro', label: 'Outro' },
] as const;

const SEEKER_SIZES = [
  { key: 'pequeno', label: 'Pequeno' },
  { key: 'medio', label: 'Médio' },
  { key: 'grande', label: 'Grande' },
] as const;

const SEEKER_OFFERS = [
  { key: 'adotar', label: 'Adotar' },
  { key: 'lar_temporario', label: 'Lar temporário' },
  { key: 'voluntariado', label: 'Voluntariado' },
  { key: 'doacao', label: 'Doação' },
] as const;

const ANIMAL_HEALTH_TAGS = [
  { key: 'vacinado', label: 'Vacinado' },
  { key: 'castrado', label: 'Castrado' },
  { key: 'vermifugado', label: 'Vermifugado' },
  { key: 'fiv_felv_negativo', label: 'FIV/FeLV negativo' },
] as const;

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
  disponivel: 'Disponível',
  em_processo: 'Em processo',
  adotado: 'Adotado',
};

interface SelectedPhotoDraft {
  id: string;
  file: File;
  previewUrl: string;
  altText: string;
}

interface PublishedAnimal {
  id: string;
  name: string;
  species: string;
  size: string;
  age_label: string;
  status: 'disponivel' | 'em_processo' | 'adotado';
  coverUrl: string | null;
  coverAlt: string;
}

function toggleValue(list: string[], value: string): string[] {
  return list.includes(value) ? list.filter((item) => item !== value) : [...list, value];
}

function formatFileSizeKb(bytes: number): string {
  if (bytes >= 1024 * 1024) {
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  }
  return `${Math.round(bytes / 1024)} KB`;
}

function getSafeExtension(file: File): string {
  if (file.type === 'image/png') return 'png';
  if (file.type === 'image/webp') return 'webp';
  return 'jpg';
}

/** Painel autenticado de abrigo ou pessoa (Issue #19, fiel ao mockup 08-painel.html). */
export function PanelDashboard() {
  const router = useRouter();
  const configured = isSupabaseConfigured();

  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [userId, setUserId] = useState<string | null>(null);
  const [accountType, setAccountType] = useState<AccountType>('seeker');
  const [connectionsCount, setConnectionsCount] = useState(0);

  // Campos comuns de perfil + contato protegido (profile_contacts)
  const [fullName, setFullName] = useState('');
  const [city, setCity] = useState('');
  const [uf, setUf] = useState('SP');
  const [bio, setBio] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactWhatsapp, setContactWhatsapp] = useState('');

  // Campos exclusivos de abrigo
  const [neighborhood, setNeighborhood] = useState('');
  const [capacity, setCapacity] = useState('');
  const [needs, setNeeds] = useState<string[]>(['adotantes']);
  const [shelterDescription, setShelterDescription] = useState('');

  // Campos exclusivos de pessoa
  const [lookingSpecies, setLookingSpecies] = useState<string[]>([]);
  const [lookingSizes, setLookingSizes] = useState<string[]>([]);
  const [offers, setOffers] = useState<string[]>(['adotar']);
  const [housingNotes, setHousingNotes] = useState('');

  // Feedback de salvamento de perfil
  const [savingProfile, setSavingProfile] = useState(false);
  const [profileError, setProfileError] = useState<string | null>(null);
  const [profileSuccess, setProfileSuccess] = useState<string | null>(null);

  // Formulário de cadastro de animal (abrigo)
  const [petName, setPetName] = useState('');
  const [petAge, setPetAge] = useState('');
  const [petSpecies, setPetSpecies] = useState<'cachorro' | 'gato' | 'outro'>('cachorro');
  const [petSize, setPetSize] = useState<'pequeno' | 'medio' | 'grande'>('medio');
  const [petDescription, setPetDescription] = useState('');
  const [petHealthTags, setPetHealthTags] = useState<string[]>(['vacinado', 'castrado']);
  const [photoDrafts, setPhotoDrafts] = useState<SelectedPhotoDraft[]>([]);
  const [photoSelectionError, setPhotoSelectionError] = useState<string | null>(null);

  const [publishingAnimal, setPublishingAnimal] = useState(false);
  const [animalError, setAnimalError] = useState<string | null>(null);
  const [animalSuccess, setAnimalSuccess] = useState<string | null>(null);

  // Animais já publicados pelo abrigo
  const [publishedAnimals, setPublishedAnimals] = useState<PublishedAnimal[]>([]);
  const [updatingAnimalId, setUpdatingAnimalId] = useState<string | null>(null);
  const [signingOut, setSigningOut] = useState(false);
  const [reloadNonce, setReloadNonce] = useState(0);
  const photoDraftsRef = useRef<SelectedPhotoDraft[]>([]);

  useEffect(() => {
    photoDraftsRef.current = photoDrafts;
  }, [photoDrafts]);

  // Limpa URLs temporárias de prévia apenas ao desmontar o componente
  useEffect(() => {
    return () => {
      for (const draft of photoDraftsRef.current) {
        URL.revokeObjectURL(draft.previewUrl);
      }
    };
  }, []);

  const loadPublishedAnimals = useCallback(async (shelterId: string) => {
    const supabase = getSupabaseBrowserClient();
    if (!supabase) return;

    const { data } = await supabase
      .from('animals')
      .select('id, name, species, size, age_label, status, animal_photos(url, alt_text, position)')
      .eq('shelter_id', shelterId)
      .order('created_at', { ascending: false });

    if (!Array.isArray(data)) {
      setPublishedAnimals([]);
      return;
    }

    const mapped: PublishedAnimal[] = data.map((row) => {
      const photos = Array.isArray(row.animal_photos)
        ? [...row.animal_photos].sort((a, b) => a.position - b.position)
        : [];
      const cover = photos[0];
      return {
        id: row.id as string,
        name: row.name as string,
        species: row.species as string,
        size: row.size as string,
        age_label: (row.age_label as string) || '',
        status: (row.status as PublishedAnimal['status']) || 'disponivel',
        coverUrl: cover?.url ?? null,
        coverAlt: cover?.alt_text ?? `Foto de ${row.name as string}`,
      };
    });

    setPublishedAnimals(mapped);
  }, []);

  useEffect(() => {
    let active = true;

    async function fetchInitialDashboard() {
      const supabase = getSupabaseBrowserClient();
      if (!supabase) {
        if (active) setLoading(false);
        return;
      }

      try {
        const { data: authData, error: authError } = await supabase.auth.getUser();
        if (!active) return;

        if (authError || !authData.user) {
          setUserId(null);
          setLoading(false);
          return;
        }

        const user = authData.user;
        const ensured = await ensureUserProfile(supabase, user);
        if (!active) return;

        if (!ensured.ok) {
          setLoadError(ensured.message);
          setLoading(false);
          return;
        }

        setUserId(user.id);
        setAccountType(ensured.accountType);

        // Carrega perfil, contato protegido e contagem de conexões
        const [profileRes, contactRes, connectionsRes] = await Promise.all([
          supabase
            .from('profiles')
            .select('full_name, city, state, bio, account_type')
            .eq('id', user.id)
            .maybeSingle(),
          supabase
            .from('profile_contacts')
            .select('contact_email, contact_whatsapp')
            .eq('profile_id', user.id)
            .maybeSingle(),
          supabase
            .from('connections')
            .select('id', { count: 'exact', head: true })
            .or(`seeker_id.eq.${user.id},shelter_id.eq.${user.id}`),
        ]);

        if (!active) return;

        if (profileRes.data) {
          setFullName(profileRes.data.full_name ?? '');
          setCity(profileRes.data.city ?? '');
          setUf((profileRes.data.state || 'SP').toUpperCase());
          setBio(profileRes.data.bio ?? '');
        }

        setContactEmail(contactRes.data?.contact_email || user.email || '');
        setContactWhatsapp(contactRes.data?.contact_whatsapp || '');
        setConnectionsCount(connectionsRes.count ?? 0);

        if (ensured.accountType === 'shelter') {
          const { data: shelterData } = await supabase
            .from('shelters')
            .select('neighborhood, capacity, needs, description')
            .eq('profile_id', user.id)
            .maybeSingle();

          if (!active) return;

          if (shelterData) {
            setNeighborhood(shelterData.neighborhood ?? '');
            setCapacity(shelterData.capacity != null ? String(shelterData.capacity) : '');
            setNeeds(Array.isArray(shelterData.needs) ? shelterData.needs : ['adotantes']);
            setShelterDescription(shelterData.description ?? '');
          }

          await loadPublishedAnimals(user.id);
        } else {
          const { data: seekerData } = await supabase
            .from('seekers')
            .select('looking_for_species, looking_for_size, offers, housing_notes')
            .eq('profile_id', user.id)
            .maybeSingle();

          if (!active) return;

          if (seekerData) {
            setLookingSpecies(
              Array.isArray(seekerData.looking_for_species) ? seekerData.looking_for_species : []
            );
            setLookingSizes(
              Array.isArray(seekerData.looking_for_size) ? seekerData.looking_for_size : []
            );
            setOffers(Array.isArray(seekerData.offers) ? seekerData.offers : ['adotar']);
            setHousingNotes(seekerData.housing_notes ?? '');
          }
        }
      } catch {
        if (active) {
          setLoadError('Não foi possível carregar os dados do seu painel agora. Tente novamente.');
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    void fetchInitialDashboard();
    return () => {
      active = false;
    };
  }, [loadPublishedAnimals, reloadNonce]);

  function handleRetryLoad() {
    setLoadError(null);
    setLoading(true);
    setReloadNonce((prev) => prev + 1);
  }

  async function handleSaveProfile(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setProfileError(null);
    setProfileSuccess(null);

    const supabase = getSupabaseBrowserClient();
    if (!supabase || !userId) return;

    if (fullName.trim().length < 2) {
      setProfileError('Informe um nome com pelo menos 2 caracteres.');
      return;
    }

    if (city.trim().length < 2) {
      setProfileError('Informe a sua cidade.');
      return;
    }

    let parsedCapacity: number | null = null;
    if (accountType === 'shelter' && capacity.trim() !== '') {
      const numeric = Number(capacity.trim());
      if (!Number.isInteger(numeric) || numeric < 0) {
        setProfileError('A capacidade aproximada precisa ser um número inteiro maior ou igual a zero.');
        return;
      }
      parsedCapacity = numeric;
    }

    setSavingProfile(true);
    let redirected = false;
    try {
      const { error: profileUpdateError } = await supabase
        .from('profiles')
        .update({
          full_name: fullName.trim(),
          city: city.trim(),
          state: uf.toUpperCase().slice(0, 2),
          bio: bio.trim(),
        })
        .eq('id', userId);

      if (profileUpdateError) {
        setProfileError('Não foi possível salvar os dados básicos do perfil.');
        return;
      }

      const { error: contactUpsertError } = await supabase.from('profile_contacts').upsert(
        {
          profile_id: userId,
          contact_email: contactEmail.trim(),
          contact_whatsapp: contactWhatsapp.trim(),
        },
        { onConflict: 'profile_id' }
      );

      if (contactUpsertError) {
        setProfileError('Perfil salvo, mas houve erro ao atualizar seus dados de contato.');
        return;
      }

      if (accountType === 'shelter') {
        const { error: shelterError } = await supabase.from('shelters').upsert(
          {
            profile_id: userId,
            neighborhood: neighborhood.trim(),
            capacity: parsedCapacity,
            needs,
            description: shelterDescription.trim(),
          },
          { onConflict: 'profile_id' }
        );

        if (shelterError) {
          setProfileError('Não foi possível salvar as necessidades e o bairro do abrigo.');
          return;
        }
      } else {
        const { error: seekerError } = await supabase.from('seekers').upsert(
          {
            profile_id: userId,
            looking_for_species: lookingSpecies,
            looking_for_size: lookingSizes,
            offers,
            housing_notes: housingNotes.trim(),
          },
          { onConflict: 'profile_id' }
        );

        if (seekerError) {
          setProfileError('Não foi possível salvar suas preferências de adoção e ajuda.');
          return;
        }
      }

      const nextPath = accountType === 'shelter' ? `/abrigos/${userId}` : `/pessoas/${userId}`;
      setProfileSuccess(
        accountType === 'shelter'
          ? 'Perfil do abrigo salvo com sucesso! Abrindo a página do abrigo...'
          : 'Perfil salvo com sucesso! Abrindo seu perfil...'
      );
      redirected = true;
      router.push(nextPath);
      router.refresh();
    } catch {
      setProfileError('Erro de conexão ao salvar o perfil. Tente novamente.');
    } finally {
      if (!redirected) {
        setSavingProfile(false);
      }
    }
  }

  function handleSelectPhotos(event: ChangeEvent<HTMLInputElement>) {
    setPhotoSelectionError(null);
    const files = Array.from(event.target.files ?? []);
    event.target.value = '';

    if (files.length === 0) return;

    const remainingSlots = MAX_PHOTOS_PER_ANIMAL - photoDrafts.length;
    if (remainingSlots <= 0) {
      setPhotoSelectionError(`Você já selecionou o máximo de ${MAX_PHOTOS_PER_ANIMAL} fotos.`);
      return;
    }

    const errors: string[] = [];
    const accepted: SelectedPhotoDraft[] = [];

    for (const file of files.slice(0, remainingSlots)) {
      if (!ALLOWED_MIME_TYPES.has(file.type)) {
        errors.push(`"${file.name}": formato inválido (envie apenas JPG, PNG ou WebP).`);
        continue;
      }
      if (file.size > MAX_PHOTO_BYTES) {
        errors.push(
          `"${file.name}": excede o limite de 2 MB (${formatFileSizeKb(file.size)}). Escolha uma imagem menor.`
        );
        continue;
      }

      const defaultName = petName.trim() || 'este animal';
      const speciesWord = SPECIES_LABELS[petSpecies]?.toLowerCase() || 'pet';
      accepted.push({
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        file,
        previewUrl: URL.createObjectURL(file),
        altText: `Foto de ${defaultName}, ${speciesWord} disponível para adoção gratuita`,
      });
    }

    if (files.length > remainingSlots) {
      errors.push(`Apenas até ${MAX_PHOTOS_PER_ANIMAL} fotos por animal são permitidas.`);
    }

    if (errors.length > 0) {
      setPhotoSelectionError(errors.join(' '));
    }

    if (accepted.length > 0) {
      setPhotoDrafts((prev) => [...prev, ...accepted]);
    }
  }

  function handleRemovePhotoDraft(draftId: string) {
    setPhotoDrafts((prev) => {
      const target = prev.find((item) => item.id === draftId);
      if (target) URL.revokeObjectURL(target.previewUrl);
      return prev.filter((item) => item.id !== draftId);
    });
  }

  function handleUpdatePhotoAlt(draftId: string, nextAlt: string) {
    setPhotoDrafts((prev) =>
      prev.map((item) => (item.id === draftId ? { ...item, altText: nextAlt } : item))
    );
  }

  async function handlePublishAnimal(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setAnimalError(null);
    setAnimalSuccess(null);

    const supabase = getSupabaseBrowserClient();
    if (!supabase || !userId || accountType !== 'shelter') return;

    if (petName.trim().length < 1) {
      setAnimalError('Informe o nome do animal.');
      return;
    }

    if (photoDrafts.length === 0) {
      setAnimalError('Adicione pelo menos 1 foto do animal (máximo de 2 MB por imagem).');
      return;
    }

    for (const draft of photoDrafts) {
      if (draft.file.size > MAX_PHOTO_BYTES) {
        setAnimalError(`A foto "${draft.file.name}" ultrapassa o limite de 2 MB.`);
        return;
      }
      if (draft.altText.trim().length < 3) {
        setAnimalError('Preencha uma descrição curta (texto alternativo) para cada foto selecionada.');
        return;
      }
    }

    setPublishingAnimal(true);
    try {
      // 1. Cria o animal (adoção sempre gratuita)
      const { data: createdAnimal, error: createAnimalError } = await supabase
        .from('animals')
        .insert({
          shelter_id: userId,
          name: petName.trim(),
          species: petSpecies,
          size: petSize,
          age_label: petAge.trim(),
          description: petDescription.trim(),
          health_tags: petHealthTags,
          status: 'disponivel',
          is_free: true,
        })
        .select('id')
        .single();

      if (createAnimalError || !createdAnimal) {
        setAnimalError('Não foi possível cadastrar o animal agora. Verifique os dados e tente novamente.');
        return;
      }

      // 2. Faz upload de cada foto no bucket `pet-photos` (pasta com auth.uid())
      const uploadedPhotoRows: Array<{
        animal_id: string;
        url: string;
        alt_text: string;
        position: number;
      }> = [];

      for (let index = 0; index < photoDrafts.length; index++) {
        const draft = photoDrafts[index];
        const ext = getSafeExtension(draft.file);
        const filePath = `${userId}/${createdAnimal.id}/${Date.now()}-${index}.${ext}`;

        const { error: uploadError } = await supabase.storage
          .from('pet-photos')
          .upload(filePath, draft.file, {
            contentType: draft.file.type,
            upsert: false,
          });

        if (uploadError) {
          setAnimalError(
            `O animal foi salvo, mas houve erro ao enviar a foto ${index + 1}. Verifique se ela tem no máximo 2 MB (JPG, PNG ou WebP).`
          );
          await loadPublishedAnimals(userId);
          return;
        }

        const { data: publicUrlData } = supabase.storage
          .from('pet-photos')
          .getPublicUrl(filePath);

        uploadedPhotoRows.push({
          animal_id: createdAnimal.id,
          url: publicUrlData.publicUrl,
          alt_text: draft.altText.trim(),
          position: index,
        });
      }

      // 3. Registra as fotos na tabela `animal_photos`
      const { error: photosInsertError } = await supabase
        .from('animal_photos')
        .insert(uploadedPhotoRows);

      if (photosInsertError) {
        setAnimalError('As fotos foram enviadas, mas não foi possível vinculá-las ao animal.');
        await loadPublishedAnimals(userId);
        return;
      }

      // Limpa o formulário e recarrega a lista
      for (const draft of photoDrafts) {
        URL.revokeObjectURL(draft.previewUrl);
      }
      setPetName('');
      setPetAge('');
      setPetSpecies('cachorro');
      setPetSize('medio');
      setPetDescription('');
      setPetHealthTags(['vacinado', 'castrado']);
      setPhotoDrafts([]);
      setAnimalSuccess('Animal publicado com sucesso para adoção gratuita!');
      await loadPublishedAnimals(userId);
    } catch {
      setAnimalError('Erro de conexão ao publicar o animal. Tente novamente.');
    } finally {
      setPublishingAnimal(false);
    }
  }

  async function handleChangeAnimalStatus(
    animalId: string,
    nextStatus: PublishedAnimal['status']
  ) {
    const supabase = getSupabaseBrowserClient();
    if (!supabase || !userId) return;

    setUpdatingAnimalId(animalId);
    try {
      const { error } = await supabase
        .from('animals')
        .update({ status: nextStatus })
        .eq('id', animalId)
        .eq('shelter_id', userId);

      if (!error) {
        setPublishedAnimals((prev) =>
          prev.map((item) => (item.id === animalId ? { ...item, status: nextStatus } : item))
        );
      }
    } finally {
      setUpdatingAnimalId(null);
    }
  }

  async function handleSignOut() {
    const supabase = getSupabaseBrowserClient();
    if (!supabase) return;

    setSigningOut(true);
    try {
      await supabase.auth.signOut();
      setUserId(null);
    } finally {
      setSigningOut(false);
    }
  }

  if (!configured) {
    return (
      <Card className="mx-auto max-w-2xl">
        <CardContent className="flex flex-col items-center gap-3 p-8 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FFF4E8] text-[#FF6B4A]">
            <AlertCircle className="h-6 w-6" aria-hidden="true" />
          </div>
          <h1 className="font-display text-2xl font-bold text-[#1F1A38]">
            Conexão com o banco em configuração
          </h1>
          <p className="text-sm text-[#6E678A]">
            Adicione as chaves públicas do Supabase neste ambiente para editar seu perfil e
            cadastrar animais no painel.
          </p>
          <Button asChild variant="outline">
            <Link href="/">Voltar ao início</Link>
          </Button>
        </CardContent>
      </Card>
    );
  }

  if (loading) {
    return (
      <Card className="mx-auto max-w-2xl">
        <CardContent className="flex flex-col items-center justify-center gap-3 p-10 text-center">
          <Loader2 className="h-7 w-7 animate-spin text-[#FF6B4A]" aria-hidden="true" />
          <p className="text-sm font-medium text-[#6E678A]">Carregando seu painel...</p>
        </CardContent>
      </Card>
    );
  }

  if (loadError) {
    return (
      <Card className="mx-auto max-w-2xl">
        <CardContent className="flex flex-col items-center gap-3 p-8 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-red-50 text-[#DC2626]">
            <AlertCircle className="h-6 w-6" aria-hidden="true" />
          </div>
          <h1 className="font-display text-2xl font-bold text-[#1F1A38]">
            Erro ao carregar o painel
          </h1>
          <p className="text-sm text-[#6E678A]">{loadError}</p>
          <Button type="button" variant="outline" onClick={handleRetryLoad}>
            Tentar novamente
          </Button>
        </CardContent>
      </Card>
    );
  }

  if (!userId) {
    return (
      <Card className="mx-auto max-w-xl">
        <CardContent className="flex flex-col items-center gap-4 p-8 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FFF0EC] text-[#FF6B4A]">
            <HeartHandshake className="h-6 w-6" aria-hidden="true" />
          </div>
          <div className="space-y-1.5">
            <h1 className="font-display text-2xl font-bold text-[#1F1A38]">
              Entre para acessar o Meu Painel
            </h1>
            <p className="text-sm text-[#6E678A]">
              Faça login ou crie sua conta gratuita como pessoa ou abrigo/ONG para atualizar seu
              perfil e publicar animais.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            <Button asChild size="lg">
              <Link href="/entrar">Entrar ou criar conta</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/abrigos">Explorar abrigos</Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      {/* Cabeçalho do painel */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <Badge variant={accountType === 'shelter' ? 'teal' : 'primary'}>
            Conta: {accountType === 'shelter' ? 'Abrigo / ONG' : 'Pessoa interessada'}
          </Badge>
          <h1 className="mt-2 font-display text-3xl font-bold text-[#1F1A38] sm:text-4xl">
            Meu Painel
          </h1>
          <p className="mt-1 text-sm text-[#6E678A] sm:text-base">
            {accountType === 'shelter'
              ? 'Atualize os dados do abrigo, informe necessidades e gerencie animais publicados.'
              : 'Mantenha seu perfil, o que você busca e como quer ajudar sempre atualizados.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Button asChild variant="outline">
            <Link href="/conexoes">
              Ver conexões {connectionsCount > 0 ? `(${connectionsCount})` : ''}
            </Link>
          </Button>
          <Button asChild variant="ghost" size="sm">
            <Link href={accountType === 'shelter' ? `/abrigos/${userId}` : `/pessoas/${userId}`}>
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
              Ver perfil público
            </Link>
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={handleSignOut}
            disabled={signingOut}
          >
            {signingOut ? (
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            ) : (
              <LogOut className="h-4 w-4" aria-hidden="true" />
            )}
            Sair
          </Button>
        </div>
      </div>

      <div
        className={`grid grid-cols-1 gap-6 ${
          accountType === 'shelter' ? 'lg:grid-cols-2 lg:items-start' : 'mx-auto max-w-2xl'
        }`}
      >
        {/* Coluna 1: Editar próprio perfil + contato protegido */}
        <Card>
          <CardContent className="p-5 sm:p-7">
            <h2 className="font-display text-xl font-bold text-[#1F1A38] sm:text-2xl">
              {accountType === 'shelter'
                ? 'Dados e necessidades do abrigo'
                : 'Meus dados e como quero ajudar'}
            </h2>

            {profileError && (
              <div
                role="alert"
                className="mt-4 flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3.5 text-sm text-[#DC2626]"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{profileError}</span>
              </div>
            )}

            {profileSuccess && (
              <div
                role="status"
                className="mt-4 flex items-start gap-2 rounded-xl border border-[#15B8A6]/40 bg-[#E6FAF7] p-3.5 text-sm text-[#0B7468]"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{profileSuccess}</span>
              </div>
            )}

            <form onSubmit={handleSaveProfile} noValidate className="mt-5 space-y-4">
              <div className="space-y-1.5">
                <label htmlFor="panel-name" className="block text-sm font-semibold text-[#1F1A38]">
                  {accountType === 'shelter' ? 'Nome do abrigo ou ONG' : 'Nome completo'}
                </label>
                <input
                  id="panel-name"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="min-h-[44px] w-full rounded-xl border border-[#E8E1D9] bg-white px-3.5 py-2.5 text-sm text-[#1F1A38] focus:border-[#15B8A6] focus:outline-none focus:ring-2 focus:ring-[#15B8A6]/20"
                />
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div className="space-y-1.5 sm:col-span-2">
                  <label htmlFor="panel-city" className="block text-sm font-semibold text-[#1F1A38]">
                    Cidade
                  </label>
                  <input
                    id="panel-city"
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="Ex.: São Paulo"
                    className="min-h-[44px] w-full rounded-xl border border-[#E8E1D9] bg-white px-3.5 py-2.5 text-sm text-[#1F1A38] focus:border-[#15B8A6] focus:outline-none focus:ring-2 focus:ring-[#15B8A6]/20"
                  />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="panel-uf" className="block text-sm font-semibold text-[#1F1A38]">
                    UF
                  </label>
                  <select
                    id="panel-uf"
                    value={uf}
                    onChange={(e) => setUf(e.target.value)}
                    className="min-h-[44px] w-full rounded-xl border border-[#E8E1D9] bg-white px-3.5 py-2.5 text-sm text-[#1F1A38] focus:border-[#15B8A6] focus:outline-none focus:ring-2 focus:ring-[#15B8A6]/20"
                  >
                    {BRAZIL_STATES.map((code) => (
                      <option key={code} value={code}>
                        {code}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {accountType === 'shelter' && (
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="panel-neighborhood"
                      className="block text-sm font-semibold text-[#1F1A38]"
                    >
                      Bairro (público)
                    </label>
                    <input
                      id="panel-neighborhood"
                      type="text"
                      value={neighborhood}
                      onChange={(e) => setNeighborhood(e.target.value)}
                      placeholder="Ex.: Tatuapé (nunca coloque rua/número)"
                      className="min-h-[44px] w-full rounded-xl border border-[#E8E1D9] bg-white px-3.5 py-2.5 text-sm text-[#1F1A38] focus:border-[#15B8A6] focus:outline-none focus:ring-2 focus:ring-[#15B8A6]/20"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label
                      htmlFor="panel-capacity"
                      className="block text-sm font-semibold text-[#1F1A38]"
                    >
                      Capacidade aproximada (animais)
                    </label>
                    <input
                      id="panel-capacity"
                      type="number"
                      min={0}
                      value={capacity}
                      onChange={(e) => setCapacity(e.target.value)}
                      placeholder="Ex.: 30"
                      className="min-h-[44px] w-full rounded-xl border border-[#E8E1D9] bg-white px-3.5 py-2.5 text-sm text-[#1F1A38] focus:border-[#15B8A6] focus:outline-none focus:ring-2 focus:ring-[#15B8A6]/20"
                    />
                  </div>
                </div>
              )}

              <div className="space-y-1.5">
                <label htmlFor="panel-bio" className="block text-sm font-semibold text-[#1F1A38]">
                  Apresentação
                </label>
                <textarea
                  id="panel-bio"
                  rows={3}
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  placeholder={
                    accountType === 'shelter'
                      ? 'Conte um pouco sobre o trabalho do abrigo e os cuidados com os animais.'
                      : 'Conte um pouco sobre você, sua rotina e sua experiência com animais.'
                  }
                  className="w-full rounded-xl border border-[#E8E1D9] bg-white px-3.5 py-2.5 text-sm text-[#1F1A38] focus:border-[#15B8A6] focus:outline-none focus:ring-2 focus:ring-[#15B8A6]/20"
                />
              </div>

              {accountType === 'shelter' ? (
                <>
                  <div className="space-y-2">
                    <span className="block text-sm font-semibold text-[#1F1A38]">
                      O que o abrigo precisa hoje
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {SHELTER_NEEDS.map((item) => {
                        const active = needs.includes(item.key);
                        return (
                          <button
                            key={item.key}
                            type="button"
                            onClick={() => setNeeds((prev) => toggleValue(prev, item.key))}
                            aria-pressed={active}
                            className={`min-h-[38px] cursor-pointer rounded-full border px-3.5 text-xs font-semibold transition-colors ${
                              active
                                ? 'border-[#15B8A6] bg-[#E6FAF7] text-[#0B7468]'
                                : 'border-[#E8E1D9] bg-white text-[#6E678A] hover:border-[#15B8A6]/60'
                            }`}
                          >
                            {active ? '✓ ' : '+ '}
                            {item.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="panel-shelter-desc"
                      className="block text-sm font-semibold text-[#1F1A38]"
                    >
                      Detalhes das necessidades atuais
                    </label>
                    <textarea
                      id="panel-shelter-desc"
                      rows={2}
                      value={shelterDescription}
                      onChange={(e) => setShelterDescription(e.target.value)}
                      placeholder="Ex.: Precisamos de ração filhote, areia higiênica e voluntários aos sábados."
                      className="w-full rounded-xl border border-[#E8E1D9] bg-white px-3.5 py-2.5 text-sm text-[#1F1A38] focus:border-[#15B8A6] focus:outline-none focus:ring-2 focus:ring-[#15B8A6]/20"
                    />
                  </div>
                </>
              ) : (
                <>
                  <div className="space-y-2">
                    <span className="block text-sm font-semibold text-[#1F1A38]">
                      Como posso ajudar
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {SEEKER_OFFERS.map((item) => {
                        const active = offers.includes(item.key);
                        return (
                          <button
                            key={item.key}
                            type="button"
                            onClick={() => setOffers((prev) => toggleValue(prev, item.key))}
                            aria-pressed={active}
                            className={`min-h-[38px] cursor-pointer rounded-full border px-3.5 text-xs font-semibold transition-colors ${
                              active
                                ? 'border-[#FF6B4A] bg-[#FFF0EC] text-[#B93518]'
                                : 'border-[#E8E1D9] bg-white text-[#6E678A] hover:border-[#FF6B4A]/60'
                            }`}
                          >
                            {active ? '✓ ' : '+ '}
                            {item.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <span className="block text-sm font-semibold text-[#1F1A38]">
                        Espécies que procuro
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {SEEKER_SPECIES.map((item) => {
                          const active = lookingSpecies.includes(item.key);
                          return (
                            <button
                              key={item.key}
                              type="button"
                              onClick={() =>
                                setLookingSpecies((prev) => toggleValue(prev, item.key))
                              }
                              aria-pressed={active}
                              className={`min-h-[36px] cursor-pointer rounded-full border px-3 text-xs font-semibold transition-colors ${
                                active
                                  ? 'border-[#15B8A6] bg-[#E6FAF7] text-[#0B7468]'
                                  : 'border-[#E8E1D9] bg-white text-[#6E678A]'
                              }`}
                            >
                              {item.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <span className="block text-sm font-semibold text-[#1F1A38]">
                        Portes desejados
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {SEEKER_SIZES.map((item) => {
                          const active = lookingSizes.includes(item.key);
                          return (
                            <button
                              key={item.key}
                              type="button"
                              onClick={() =>
                                setLookingSizes((prev) => toggleValue(prev, item.key))
                              }
                              aria-pressed={active}
                              className={`min-h-[36px] cursor-pointer rounded-full border px-3 text-xs font-semibold transition-colors ${
                                active
                                  ? 'border-[#15B8A6] bg-[#E6FAF7] text-[#0B7468]'
                                  : 'border-[#E8E1D9] bg-white text-[#6E678A]'
                              }`}
                            >
                              {item.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="panel-housing"
                      className="block text-sm font-semibold text-[#1F1A38]"
                    >
                      Sobre o meu lar (ex.: apartamento telado, quintal fechado)
                    </label>
                    <textarea
                      id="panel-housing"
                      rows={2}
                      value={housingNotes}
                      onChange={(e) => setHousingNotes(e.target.value)}
                      placeholder="Ex.: Apartamento com todas as janelas teladas; moro com minha família."
                      className="w-full rounded-xl border border-[#E8E1D9] bg-white px-3.5 py-2.5 text-sm text-[#1F1A38] focus:border-[#15B8A6] focus:outline-none focus:ring-2 focus:ring-[#15B8A6]/20"
                    />
                  </div>
                </>
              )}

              {/* Contatos protegidos por RLS */}
              <div className="space-y-3 rounded-xl border border-[#E8E1D9] bg-[#FFFDF7] p-4">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#1F1A38]">
                  <ShieldCheck className="h-4 w-4 text-[#15B8A6]" aria-hidden="true" />
                  Contato privado (liberado apenas após aceite)
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div className="space-y-1">
                    <label
                      htmlFor="panel-contact-email"
                      className="block text-xs font-semibold text-[#474066]"
                    >
                      E-mail para contato
                    </label>
                    <input
                      id="panel-contact-email"
                      type="email"
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                      placeholder="contato@exemplo.com"
                      className="min-h-[42px] w-full rounded-xl border border-[#E8E1D9] bg-white px-3 py-2 text-sm text-[#1F1A38] focus:border-[#15B8A6] focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1">
                    <label
                      htmlFor="panel-contact-whatsapp"
                      className="block text-xs font-semibold text-[#474066]"
                    >
                      WhatsApp / Telefone
                    </label>
                    <input
                      id="panel-contact-whatsapp"
                      type="tel"
                      value={contactWhatsapp}
                      onChange={(e) => setContactWhatsapp(e.target.value)}
                      placeholder="(11) 99999-0000"
                      className="min-h-[42px] w-full rounded-xl border border-[#E8E1D9] bg-white px-3 py-2 text-sm text-[#1F1A38] focus:border-[#15B8A6] focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {profileError && (
                <div
                  role="alert"
                  className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3.5 text-sm text-[#DC2626]"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{profileError}</span>
                </div>
              )}

              {profileSuccess && (
                <div
                  role="status"
                  className="flex items-start gap-2 rounded-xl border border-[#15B8A6]/40 bg-[#E6FAF7] p-3.5 text-sm text-[#0B7468]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{profileSuccess}</span>
                </div>
              )}

              <Button
                type="submit"
                variant="secondary"
                size="lg"
                disabled={savingProfile}
                className="w-full"
              >
                {savingProfile ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    Salvando e carregando...
                  </>
                ) : accountType === 'shelter' ? (
                  'Salvar perfil do abrigo'
                ) : (
                  'Salvar meu perfil'
                )}
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Coluna 2 (exclusiva de Abrigo/ONG): Cadastrar animal com fotos <= 2 MB + lista publicados */}
        {accountType === 'shelter' && (
          <div className="space-y-6">
            <Card>
              <CardContent className="p-5 sm:p-7">
                <h2 className="font-display text-xl font-bold text-[#1F1A38] sm:text-2xl">
                  Cadastrar novo animal
                </h2>
                <p className="mt-1 text-xs text-[#6E678A]">
                  Todas as adoções no Adoção Pets são 100% gratuitas e responsáveis.
                </p>

                {animalError && (
                  <div
                    role="alert"
                    className="mt-4 flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3.5 text-sm text-[#DC2626]"
                  >
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{animalError}</span>
                  </div>
                )}

                {animalSuccess && (
                  <div
                    role="status"
                    className="mt-4 flex items-start gap-2 rounded-xl border border-[#15B8A6]/40 bg-[#E6FAF7] p-3.5 text-sm text-[#0B7468]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{animalSuccess}</span>
                  </div>
                )}

                <form onSubmit={handlePublishAnimal} className="mt-5 space-y-4">
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div className="space-y-1.5">
                      <label htmlFor="pet-name" className="block text-sm font-semibold text-[#1F1A38]">
                        Nome do animal
                      </label>
                      <input
                        id="pet-name"
                        type="text"
                        required
                        value={petName}
                        onChange={(e) => setPetName(e.target.value)}
                        placeholder="Ex.: Pipoca"
                        className="min-h-[44px] w-full rounded-xl border border-[#E8E1D9] bg-white px-3.5 py-2.5 text-sm text-[#1F1A38] focus:border-[#FF6B4A] focus:outline-none focus:ring-2 focus:ring-[#FF6B4A]/20"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label htmlFor="pet-age" className="block text-sm font-semibold text-[#1F1A38]">
                        Idade aproximada
                      </label>
                      <input
                        id="pet-age"
                        type="text"
                        value={petAge}
                        onChange={(e) => setPetAge(e.target.value)}
                        placeholder="Ex.: 2 anos ou 6 meses"
                        className="min-h-[44px] w-full rounded-xl border border-[#E8E1D9] bg-white px-3.5 py-2.5 text-sm text-[#1F1A38] focus:border-[#FF6B4A] focus:outline-none focus:ring-2 focus:ring-[#FF6B4A]/20"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="pet-species"
                        className="block text-sm font-semibold text-[#1F1A38]"
                      >
                        Espécie
                      </label>
                      <select
                        id="pet-species"
                        value={petSpecies}
                        onChange={(e) =>
                          setPetSpecies(e.target.value as 'cachorro' | 'gato' | 'outro')
                        }
                        className="min-h-[44px] w-full rounded-xl border border-[#E8E1D9] bg-white px-3.5 py-2.5 text-sm text-[#1F1A38] focus:border-[#FF6B4A] focus:outline-none"
                      >
                        <option value="cachorro">Cão</option>
                        <option value="gato">Gato</option>
                        <option value="outro">Outro</option>
                      </select>
                    </div>
                    <div className="space-y-1.5">
                      <label htmlFor="pet-size" className="block text-sm font-semibold text-[#1F1A38]">
                        Porte
                      </label>
                      <select
                        id="pet-size"
                        value={petSize}
                        onChange={(e) =>
                          setPetSize(e.target.value as 'pequeno' | 'medio' | 'grande')
                        }
                        className="min-h-[44px] w-full rounded-xl border border-[#E8E1D9] bg-white px-3.5 py-2.5 text-sm text-[#1F1A38] focus:border-[#FF6B4A] focus:outline-none"
                      >
                        <option value="pequeno">Pequeno</option>
                        <option value="medio">Médio</option>
                        <option value="grande">Grande</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="pet-description"
                      className="block text-sm font-semibold text-[#1F1A38]"
                    >
                      História e temperamento
                    </label>
                    <textarea
                      id="pet-description"
                      rows={3}
                      value={petDescription}
                      onChange={(e) => setPetDescription(e.target.value)}
                      placeholder="Conte como ele se comporta com pessoas, crianças ou outros animais."
                      className="w-full rounded-xl border border-[#E8E1D9] bg-white px-3.5 py-2.5 text-sm text-[#1F1A38] focus:border-[#FF6B4A] focus:outline-none"
                    />
                  </div>

                  <div className="space-y-2">
                    <span className="block text-sm font-semibold text-[#1F1A38]">
                      Cuidados de saúde
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {ANIMAL_HEALTH_TAGS.map((tag) => {
                        const active = petHealthTags.includes(tag.key);
                        return (
                          <button
                            key={tag.key}
                            type="button"
                            onClick={() =>
                              setPetHealthTags((prev) => toggleValue(prev, tag.key))
                            }
                            aria-pressed={active}
                            className={`min-h-[36px] cursor-pointer rounded-full border px-3 text-xs font-semibold transition-colors ${
                              active
                                ? 'border-[#15B8A6] bg-[#E6FAF7] text-[#0B7468]'
                                : 'border-[#E8E1D9] bg-white text-[#6E678A]'
                            }`}
                          >
                            {active ? '✓ ' : '+ '}
                            {tag.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Upload de fotos (limite 2 MB + alt_text obrigatório) */}
                  <div className="rounded-2xl border-2 border-dashed border-[#E8E1D9] bg-[#FFF4E8] p-5 text-center">
                    <ImagePlus className="mx-auto h-7 w-7 text-[#FF6B4A]" aria-hidden="true" />
                    <p className="mt-2 text-sm font-semibold text-[#1F1A38]">Fotos do animal</p>
                    <p className="mt-1 text-xs text-[#6E678A]">
                      Envie até {MAX_PHOTOS_PER_ANIMAL} imagens JPG, PNG ou WebP.{' '}
                      <strong className="text-[#1F1A38]">Limite máximo de 2 MB por foto.</strong>
                    </p>

                    <label
                      htmlFor="pet-photos-input"
                      className="mt-3 inline-flex min-h-[40px] cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#E8E1D9] bg-white px-4 text-xs font-semibold text-[#1F1A38] transition-colors hover:border-[#1F1A38]"
                    >
                      <Upload className="h-4 w-4" aria-hidden="true" />
                      Selecionar fotos ({photoDrafts.length}/{MAX_PHOTOS_PER_ANIMAL})
                    </label>
                    <input
                      id="pet-photos-input"
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      multiple
                      onChange={handleSelectPhotos}
                      className="sr-only"
                    />

                    {photoSelectionError && (
                      <p role="alert" className="mt-3 text-xs font-medium text-[#DC2626]">
                        {photoSelectionError}
                      </p>
                    )}
                  </div>

                  {photoDrafts.length > 0 && (
                    <div className="space-y-3">
                      {photoDrafts.map((draft, idx) => (
                        <div
                          key={draft.id}
                          className="flex flex-col gap-3 rounded-xl border border-[#E8E1D9] bg-white p-3 sm:flex-row sm:items-center"
                        >
                          <div className="relative h-16 w-20 shrink-0 overflow-hidden rounded-lg bg-[#FFF4E8]">
                            <Image
                              src={draft.previewUrl}
                              alt={draft.altText || `Prévia da foto ${idx + 1}`}
                              fill
                              unoptimized
                              className="object-cover"
                            />
                          </div>
                          <div className="flex-1 space-y-1">
                            <div className="flex items-center justify-between gap-2 text-xs text-[#6E678A]">
                              <span className="truncate font-medium text-[#1F1A38]">
                                {draft.file.name}
                              </span>
                              <span className="shrink-0">{formatFileSizeKb(draft.file.size)}</span>
                            </div>
                            <label
                              htmlFor={`alt-${draft.id}`}
                              className="block text-[11px] font-semibold text-[#6E678A]"
                            >
                              Descrição da foto (texto alternativo para acessibilidade)
                            </label>
                            <input
                              id={`alt-${draft.id}`}
                              type="text"
                              required
                              minLength={3}
                              value={draft.altText}
                              onChange={(e) => handleUpdatePhotoAlt(draft.id, e.target.value)}
                              className="min-h-[38px] w-full rounded-lg border border-[#E8E1D9] px-2.5 py-1.5 text-xs text-[#1F1A38] focus:border-[#FF6B4A] focus:outline-none"
                            />
                          </div>
                          <button
                            type="button"
                            onClick={() => handleRemovePhotoDraft(draft.id)}
                            aria-label={`Remover foto ${idx + 1}`}
                            className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center self-end rounded-lg text-[#DC2626] hover:bg-red-50 sm:self-center"
                          >
                            <Trash2 className="h-4 w-4" aria-hidden="true" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}

                  <Button
                    type="submit"
                    size="lg"
                    disabled={publishingAnimal}
                    className="w-full"
                  >
                    {publishingAnimal ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                        Enviando fotos e publicando...
                      </>
                    ) : (
                      'Publicar animal para adoção gratuita'
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Animais já publicados pelo abrigo */}
            <Card>
              <CardContent className="p-5 sm:p-7">
                <h2 className="font-display text-xl font-bold text-[#1F1A38]">
                  Animais já publicados ({publishedAnimals.length})
                </h2>

                {publishedAnimals.length === 0 ? (
                  <div className="mt-4 flex flex-col items-center gap-2 rounded-xl border border-[#E8E1D9] bg-[#FFFDF7] p-6 text-center">
                    <PawPrint className="h-6 w-6 text-[#15B8A6]" aria-hidden="true" />
                    <p className="text-sm font-medium text-[#1F1A38]">
                      Nenhum animal publicado ainda
                    </p>
                    <p className="text-xs text-[#6E678A]">
                      Use o formulário acima para cadastrar o primeiro animal do seu abrigo.
                    </p>
                  </div>
                ) : (
                  <div className="mt-4 space-y-3">
                    {publishedAnimals.map((animal) => (
                      <div
                        key={animal.id}
                        className="flex flex-col gap-3 rounded-xl border border-[#E8E1D9] bg-white p-3 sm:flex-row sm:items-center sm:justify-between"
                      >
                        <div className="flex items-center gap-3">
                          <div className="relative h-12 w-16 shrink-0 overflow-hidden rounded-lg bg-[#FFF4E8]">
                            {animal.coverUrl ? (
                              <Image
                                src={animal.coverUrl}
                                alt={animal.coverAlt}
                                fill
                                sizes="64px"
                                className="object-cover"
                              />
                            ) : (
                              <div className="flex h-full w-full items-center justify-center text-[#6E678A]">
                                <PawPrint className="h-5 w-5" aria-hidden="true" />
                              </div>
                            )}
                          </div>
                          <div>
                            <div className="text-sm font-bold text-[#1F1A38]">{animal.name}</div>
                            <div className="text-xs text-[#6E678A]">
                              {SPECIES_LABELS[animal.species] ?? 'Pet'} •{' '}
                              {SIZE_LABELS[animal.size] ?? animal.size} •{' '}
                              {STATUS_LABELS[animal.status] ?? animal.status}
                            </div>
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                          <select
                            aria-label={`Alterar status de ${animal.name}`}
                            value={animal.status}
                            disabled={updatingAnimalId === animal.id}
                            onChange={(e) =>
                              void handleChangeAnimalStatus(
                                animal.id,
                                e.target.value as PublishedAnimal['status']
                              )
                            }
                            className="min-h-[38px] rounded-xl border border-[#E8E1D9] bg-[#FFFDF7] px-2.5 text-xs font-semibold text-[#1F1A38]"
                          >
                            <option value="disponivel">Disponível</option>
                            <option value="em_processo">Em processo</option>
                            <option value="adotado">Adotado</option>
                          </select>

                          <Button asChild variant="outline" size="sm">
                            <Link href={`/animais/${animal.id}`}>Ver ficha</Link>
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
