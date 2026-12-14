import { createClient, type SupabaseClient, type User } from '@supabase/supabase-js';

export type AccountType = 'shelter' | 'seeker';

export interface ProfileSeedInput {
  accountType: AccountType;
  fullName: string;
  city: string;
  state: string;
}

let browserClient: SupabaseClient | null = null;

/** Verifica se as variáveis públicas do Supabase estão configuradas no ambiente. */
export function isSupabaseConfigured(): boolean {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim();
  return Boolean(url && anonKey);
}

/** Retorna um cliente singleton do Supabase para uso no navegador (Auth, RLS e Storage). */
export function getSupabaseBrowserClient(): SupabaseClient | null {
  if (!isSupabaseConfigured()) {
    return null;
  }

  if (!browserClient) {
    browserClient = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!.trim(),
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!.trim(),
      {
        auth: {
          persistSession: true,
          autoRefreshToken: true,
          detectSessionInUrl: true,
        },
      }
    );
  }

  return browserClient;
}

/** Traduz mensagens comuns do Supabase Auth para português claro. */
export function translateAuthError(rawMessage: string): string {
  const msg = rawMessage.toLowerCase();

  if (msg.includes('invalid login credentials')) {
    return 'E-mail ou senha incorretos. Confira seus dados e tente novamente.';
  }
  if (msg.includes('user already registered') || msg.includes('already been registered')) {
    return 'Este e-mail já possui cadastro. Use a aba "Entrar" para acessar sua conta.';
  }
  if (msg.includes('password should be at least')) {
    return 'A senha precisa ter pelo menos 6 caracteres.';
  }
  if (msg.includes('email not confirmed')) {
    return 'Seu e-mail ainda não foi confirmado. Verifique sua caixa de entrada (e o spam).';
  }
  if (msg.includes('rate limit') || msg.includes('too many requests')) {
    return 'Muitas tentativas seguidas. Aguarde alguns instantes e tente novamente.';
  }
  if (msg.includes('invalid email') || msg.includes('unable to validate email')) {
    return 'Digite um endereço de e-mail válido.';
  }
  if (msg.includes('network') || msg.includes('failed to fetch')) {
    return 'Não foi possível conectar ao servidor agora. Verifique sua internet e tente novamente.';
  }

  return 'Não foi possível concluir a operação agora. Tente novamente em instantes.';
}

/**
 * Garante que o usuário autenticado possua registros iniciais em `profiles`,
 * `profile_contacts` e `shelters` (ou `seekers`) sem sobrescrever dados já salvos.
 */
export async function ensureUserProfile(
  supabase: SupabaseClient,
  user: User,
  fallback?: Partial<ProfileSeedInput>
): Promise<{ ok: true; accountType: AccountType } | { ok: false; message: string }> {
  const meta = (user.user_metadata ?? {}) as Record<string, unknown>;
  const rawType = fallback?.accountType ?? (meta.account_type === 'shelter' ? 'shelter' : 'seeker');
  const accountType: AccountType = rawType === 'shelter' ? 'shelter' : 'seeker';

  const fullNameCandidate =
    fallback?.fullName?.trim() ||
    (typeof meta.full_name === 'string' ? meta.full_name.trim() : '') ||
    user.email?.split('@')[0]?.trim() ||
    'Usuário SocialPet';

  const fullName = fullNameCandidate.length >= 2 ? fullNameCandidate : `${fullNameCandidate} Pet`;
  const city =
    fallback?.city?.trim() || (typeof meta.city === 'string' ? meta.city.trim() : '');
  const state =
    (fallback?.state?.trim() || (typeof meta.state === 'string' ? meta.state.trim() : ''))
      .toUpperCase()
      .slice(0, 2);

  // 1. Verifica/cria `profiles`
  const { data: existingProfile, error: profileLookupError } = await supabase
    .from('profiles')
    .select('id, account_type')
    .eq('id', user.id)
    .maybeSingle();

  if (profileLookupError) {
    return { ok: false, message: 'Não foi possível verificar seu perfil no banco de dados.' };
  }

  const finalAccountType: AccountType =
    existingProfile?.account_type === 'shelter' || existingProfile?.account_type === 'seeker'
      ? existingProfile.account_type
      : accountType;

  if (!existingProfile) {
    const { error: insertProfileError } = await supabase.from('profiles').insert({
      id: user.id,
      account_type: finalAccountType,
      full_name: fullName,
      city,
      state,
      bio: '',
    });

    if (insertProfileError) {
      return { ok: false, message: 'Conta criada, mas houve erro ao salvar seu perfil inicial.' };
    }
  }

  // 2. Verifica/cria `profile_contacts` (protegido por RLS)
  const { data: existingContact } = await supabase
    .from('profile_contacts')
    .select('profile_id')
    .eq('profile_id', user.id)
    .maybeSingle();

  if (!existingContact) {
    await supabase.from('profile_contacts').insert({
      profile_id: user.id,
      contact_email: user.email ?? '',
      contact_whatsapp: '',
    });
  }

  // 3. Verifica/cria `shelters` ou `seekers` conforme o tipo da conta
  if (finalAccountType === 'shelter') {
    const { data: existingShelter } = await supabase
      .from('shelters')
      .select('profile_id')
      .eq('profile_id', user.id)
      .maybeSingle();

    if (!existingShelter) {
      const { error: shelterError } = await supabase.from('shelters').insert({
        profile_id: user.id,
        neighborhood: '',
        needs: ['adotantes'],
        description: '',
      });

      if (shelterError) {
        return {
          ok: false,
          message: 'Perfil salvo, mas houve erro ao inicializar os dados do abrigo.',
        };
      }
    }
  } else {
    const { data: existingSeeker } = await supabase
      .from('seekers')
      .select('profile_id')
      .eq('profile_id', user.id)
      .maybeSingle();

    if (!existingSeeker) {
      const { error: seekerError } = await supabase.from('seekers').insert({
        profile_id: user.id,
        looking_for_species: [],
        looking_for_size: [],
        offers: ['adotar'],
        housing_notes: '',
      });

      if (seekerError) {
        return {
          ok: false,
          message: 'Perfil salvo, mas houve erro ao inicializar suas preferências.',
        };
      }
    }
  }

  return { ok: true, accountType: finalAccountType };
}
