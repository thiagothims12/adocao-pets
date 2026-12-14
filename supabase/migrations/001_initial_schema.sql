-- ============================================================================
-- Projeto SocialPet (adocao-pets) — Issue #14
-- Schema inicial do banco Supabase, políticas RLS e Storage (limite 2 MB)
-- Executar no SQL Editor do projeto de teste (socialpet-dev)
-- ============================================================================

create extension if not exists "pgcrypto";

-- Helper: atualiza automaticamente updated_at em qualquer UPDATE
create or replace function public.handle_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- ============================================================================
-- 1. PROFILES (dados públicos mínimos de toda conta: abrigo ou pessoa)
-- ============================================================================
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  account_type text not null check (account_type in ('shelter', 'seeker')),
  full_name text not null check (char_length(trim(full_name)) >= 2),
  city text not null default '',
  state text not null default '',
  avatar_url text,
  bio text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

drop trigger if exists trg_profiles_updated_at on public.profiles;
create trigger trg_profiles_updated_at
  before update on public.profiles
  for each row execute function public.handle_updated_at();

alter table public.profiles enable row level security;

drop policy if exists "profiles_select_public" on public.profiles;
create policy "profiles_select_public"
  on public.profiles for select
  using (true);

drop policy if exists "profiles_insert_own" on public.profiles;
create policy "profiles_insert_own"
  on public.profiles for insert
  to authenticated
  with check (auth.uid() = id);

drop policy if exists "profiles_update_own" on public.profiles;
create policy "profiles_update_own"
  on public.profiles for update
  to authenticated
  using (auth.uid() = id)
  with check (auth.uid() = id);

drop policy if exists "profiles_delete_own" on public.profiles;
create policy "profiles_delete_own"
  on public.profiles for delete
  to authenticated
  using (auth.uid() = id);

-- ============================================================================
-- 2. SHELTERS (dados específicos de abrigos — apenas bairro/cidade, nunca endereço completo)
-- ============================================================================
create table if not exists public.shelters (
  profile_id uuid primary key references public.profiles(id) on delete cascade,
  neighborhood text not null default '',
  capacity integer check (capacity is null or capacity >= 0),
  needs text[] not null default '{}' check (
    needs <@ array['adotantes', 'lar_temporario', 'voluntarios', 'doacoes']::text[]
  ),
  description text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

drop trigger if exists trg_shelters_updated_at on public.shelters;
create trigger trg_shelters_updated_at
  before update on public.shelters
  for each row execute function public.handle_updated_at();

alter table public.shelters enable row level security;

drop policy if exists "shelters_select_public" on public.shelters;
create policy "shelters_select_public"
  on public.shelters for select
  using (true);

drop policy if exists "shelters_insert_own_shelter" on public.shelters;
create policy "shelters_insert_own_shelter"
  on public.shelters for insert
  to authenticated
  with check (
    auth.uid() = profile_id
    and exists (
      select 1 from public.profiles p
      where p.id = auth.uid() and p.account_type = 'shelter'
    )
  );

drop policy if exists "shelters_update_own_shelter" on public.shelters;
create policy "shelters_update_own_shelter"
  on public.shelters for update
  to authenticated
  using (auth.uid() = profile_id)
  with check (auth.uid() = profile_id);

drop policy if exists "shelters_delete_own_shelter" on public.shelters;
create policy "shelters_delete_own_shelter"
  on public.shelters for delete
  to authenticated
  using (auth.uid() = profile_id);

-- ============================================================================
-- 3. SEEKERS (dados específicos de pessoas: o que busca e o que oferece)
-- ============================================================================
create table if not exists public.seekers (
  profile_id uuid primary key references public.profiles(id) on delete cascade,
  looking_for_species text[] not null default '{}' check (
    looking_for_species <@ array['cachorro', 'gato', 'outro']::text[]
  ),
  looking_for_size text[] not null default '{}' check (
    looking_for_size <@ array['pequeno', 'medio', 'grande']::text[]
  ),
  offers text[] not null default '{}' check (
    offers <@ array['adotar', 'lar_temporario', 'voluntariado', 'doacao']::text[]
  ),
  housing_notes text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

drop trigger if exists trg_seekers_updated_at on public.seekers;
create trigger trg_seekers_updated_at
  before update on public.seekers
  for each row execute function public.handle_updated_at();

alter table public.seekers enable row level security;

drop policy if exists "seekers_select_public" on public.seekers;
create policy "seekers_select_public"
  on public.seekers for select
  using (true);

drop policy if exists "seekers_insert_own_seeker" on public.seekers;
create policy "seekers_insert_own_seeker"
  on public.seekers for insert
  to authenticated
  with check (
    auth.uid() = profile_id
    and exists (
      select 1 from public.profiles p
      where p.id = auth.uid() and p.account_type = 'seeker'
    )
  );

drop policy if exists "seekers_update_own_seeker" on public.seekers;
create policy "seekers_update_own_seeker"
  on public.seekers for update
  to authenticated
  using (auth.uid() = profile_id)
  with check (auth.uid() = profile_id);

drop policy if exists "seekers_delete_own_seeker" on public.seekers;
create policy "seekers_delete_own_seeker"
  on public.seekers for delete
  to authenticated
  using (auth.uid() = profile_id);

-- ============================================================================
-- 4. ANIMALS (somente abrigos cadastram; adoção sempre gratuita)
-- ============================================================================
create table if not exists public.animals (
  id uuid primary key default gen_random_uuid(),
  shelter_id uuid not null references public.shelters(profile_id) on delete cascade,
  name text not null check (char_length(trim(name)) >= 1),
  species text not null check (species in ('cachorro', 'gato', 'outro')),
  size text not null check (size in ('pequeno', 'medio', 'grande')),
  age_label text not null default '',
  description text not null default '',
  health_tags text[] not null default '{}',
  status text not null default 'disponivel' check (status in ('disponivel', 'em_processo', 'adotado')),
  is_free boolean not null default true check (is_free = true),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_animals_shelter_id on public.animals(shelter_id);
create index if not exists idx_animals_status on public.animals(status);

drop trigger if exists trg_animals_updated_at on public.animals;
create trigger trg_animals_updated_at
  before update on public.animals
  for each row execute function public.handle_updated_at();

alter table public.animals enable row level security;

drop policy if exists "animals_select_public" on public.animals;
create policy "animals_select_public"
  on public.animals for select
  using (true);

drop policy if exists "animals_insert_own_shelter" on public.animals;
create policy "animals_insert_own_shelter"
  on public.animals for insert
  to authenticated
  with check (auth.uid() = shelter_id);

drop policy if exists "animals_update_own_shelter" on public.animals;
create policy "animals_update_own_shelter"
  on public.animals for update
  to authenticated
  using (auth.uid() = shelter_id)
  with check (auth.uid() = shelter_id);

drop policy if exists "animals_delete_own_shelter" on public.animals;
create policy "animals_delete_own_shelter"
  on public.animals for delete
  to authenticated
  using (auth.uid() = shelter_id);

-- ============================================================================
-- 5. ANIMAL_PHOTOS (galeria de fotos com texto alternativo obrigatório)
-- ============================================================================
create table if not exists public.animal_photos (
  id uuid primary key default gen_random_uuid(),
  animal_id uuid not null references public.animals(id) on delete cascade,
  url text not null,
  alt_text text not null check (char_length(trim(alt_text)) >= 3),
  position integer not null default 0,
  created_at timestamptz not null default now()
);

create index if not exists idx_animal_photos_animal_id on public.animal_photos(animal_id);

alter table public.animal_photos enable row level security;

drop policy if exists "animal_photos_select_public" on public.animal_photos;
create policy "animal_photos_select_public"
  on public.animal_photos for select
  using (true);

drop policy if exists "animal_photos_insert_owner_shelter" on public.animal_photos;
create policy "animal_photos_insert_owner_shelter"
  on public.animal_photos for insert
  to authenticated
  with check (
    exists (
      select 1 from public.animals a
      where a.id = animal_id and a.shelter_id = auth.uid()
    )
  );

drop policy if exists "animal_photos_update_owner_shelter" on public.animal_photos;
create policy "animal_photos_update_owner_shelter"
  on public.animal_photos for update
  to authenticated
  using (
    exists (
      select 1 from public.animals a
      where a.id = animal_id and a.shelter_id = auth.uid()
    )
  );

drop policy if exists "animal_photos_delete_owner_shelter" on public.animal_photos;
create policy "animal_photos_delete_owner_shelter"
  on public.animal_photos for delete
  to authenticated
  using (
    exists (
      select 1 from public.animals a
      where a.id = animal_id and a.shelter_id = auth.uid()
    )
  );

-- ============================================================================
-- 6. CONNECTIONS (privacidade estrita + confirmação 18+ + aceite pelo abrigo)
-- ============================================================================
create table if not exists public.connections (
  id uuid primary key default gen_random_uuid(),
  seeker_id uuid not null references public.seekers(profile_id) on delete cascade,
  shelter_id uuid not null references public.shelters(profile_id) on delete cascade,
  animal_id uuid references public.animals(id) on delete set null,
  interest_type text not null check (interest_type in ('adotar', 'lar_temporario', 'voluntariado', 'doacao')),
  message text not null default '',
  is_adult_confirmed boolean not null check (is_adult_confirmed = true),
  status text not null default 'pendente' check (status in ('pendente', 'aceita', 'recusada')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_connections_seeker_id on public.connections(seeker_id);
create index if not exists idx_connections_shelter_id on public.connections(shelter_id);

drop trigger if exists trg_connections_updated_at on public.connections;
create trigger trg_connections_updated_at
  before update on public.connections
  for each row execute function public.handle_updated_at();

alter table public.connections enable row level security;

-- Apenas a pessoa solicitante e o abrigo envolvido podem ler (terceiros NUNCA veem)
drop policy if exists "connections_select_involved_only" on public.connections;
create policy "connections_select_involved_only"
  on public.connections for select
  to authenticated
  using (auth.uid() = seeker_id or auth.uid() = shelter_id);

-- Apenas a pessoa cria interesse, sempre como 'pendente' e com 18+ confirmado
drop policy if exists "connections_insert_seeker_only" on public.connections;
create policy "connections_insert_seeker_only"
  on public.connections for insert
  to authenticated
  with check (
    auth.uid() = seeker_id
    and status = 'pendente'
    and is_adult_confirmed = true
  );

-- Apenas o abrigo envolvido pode aceitar ou recusar
drop policy if exists "connections_update_shelter_only" on public.connections;
create policy "connections_update_shelter_only"
  on public.connections for update
  to authenticated
  using (auth.uid() = shelter_id)
  with check (auth.uid() = shelter_id);

-- A pessoa pode cancelar (deletar) enquanto ainda estiver pendente
drop policy if exists "connections_delete_seeker_pending" on public.connections;
create policy "connections_delete_seeker_pending"
  on public.connections for delete
  to authenticated
  using (auth.uid() = seeker_id and status = 'pendente');

-- ============================================================================
-- 7. PROFILE_CONTACTS (contato liberado SOMENTE após aceite do abrigo!)
-- ============================================================================
create table if not exists public.profile_contacts (
  profile_id uuid primary key references public.profiles(id) on delete cascade,
  contact_email text not null default '',
  contact_whatsapp text not null default '',
  updated_at timestamptz not null default now()
);

drop trigger if exists trg_profile_contacts_updated_at on public.profile_contacts;
create trigger trg_profile_contacts_updated_at
  before update on public.profile_contacts
  for each row execute function public.handle_updated_at();

alter table public.profile_contacts enable row level security;

-- Só o próprio dono lê OU a outra parte de uma conexão com status = 'aceita'
drop policy if exists "profile_contacts_select_owner_or_accepted" on public.profile_contacts;
create policy "profile_contacts_select_owner_or_accepted"
  on public.profile_contacts for select
  to authenticated
  using (
    auth.uid() = profile_id
    or exists (
      select 1 from public.connections c
      where c.status = 'aceita'
        and (
          (c.seeker_id = auth.uid() and c.shelter_id = profile_id)
          or (c.shelter_id = auth.uid() and c.seeker_id = profile_id)
        )
    )
  );

drop policy if exists "profile_contacts_insert_own" on public.profile_contacts;
create policy "profile_contacts_insert_own"
  on public.profile_contacts for insert
  to authenticated
  with check (auth.uid() = profile_id);

drop policy if exists "profile_contacts_update_own" on public.profile_contacts;
create policy "profile_contacts_update_own"
  on public.profile_contacts for update
  to authenticated
  using (auth.uid() = profile_id)
  with check (auth.uid() = profile_id);

drop policy if exists "profile_contacts_delete_own" on public.profile_contacts;
create policy "profile_contacts_delete_own"
  on public.profile_contacts for delete
  to authenticated
  using (auth.uid() = profile_id);

-- ============================================================================
-- 8. STORAGE BUCKET: pet-photos (imagens até 2 MB: jpg, png, webp)
-- ============================================================================
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'pet-photos',
  'pet-photos',
  true,
  2097152,
  array['image/jpeg', 'image/png', 'image/webp']
)
on conflict (id) do update
set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "pet_photos_public_read" on storage.objects;
create policy "pet_photos_public_read"
  on storage.objects for select
  using (bucket_id = 'pet-photos');

drop policy if exists "pet_photos_authenticated_upload_own_folder" on storage.objects;
create policy "pet_photos_authenticated_upload_own_folder"
  on storage.objects for insert
  to authenticated
  with check (
    bucket_id = 'pet-photos'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

drop policy if exists "pet_photos_authenticated_update_own_folder" on storage.objects;
create policy "pet_photos_authenticated_update_own_folder"
  on storage.objects for update
  to authenticated
  using (
    bucket_id = 'pet-photos'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

drop policy if exists "pet_photos_authenticated_delete_own_folder" on storage.objects;
create policy "pet_photos_authenticated_delete_own_folder"
  on storage.objects for delete
  to authenticated
  using (
    bucket_id = 'pet-photos'
    and (storage.foldername(name))[1] = auth.uid()::text
  );
