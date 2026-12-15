'use client';

import { useEffect, useState, type FormEvent } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import {
  AlertCircle,
  CheckCircle2,
  Eye,
  EyeOff,
  HeartHandshake,
  Home,
  Loader2,
  LogOut,
  ShieldCheck,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import {
  ensureUserProfile,
  getSupabaseBrowserClient,
  isSupabaseConfigured,
  translateAuthError,
  type AccountType,
} from '@/lib/supabase/browser';

type AuthMode = 'login' | 'signup' | 'forgot' | 'reset';

interface ConnectedAccount {
  email: string;
  fullName: string;
  accountType: AccountType;
}

const BRAZIL_STATES = [
  'AC', 'AL', 'AP', 'AM', 'BA', 'CE', 'DF', 'ES', 'GO',
  'MA', 'MT', 'MS', 'MG', 'PA', 'PB', 'PR', 'PE', 'PI',
  'RJ', 'RN', 'RS', 'RO', 'RR', 'SC', 'SP', 'SE', 'TO',
] as const;

/** Formulário interativo de entrada e criação de conta (Issue #16, fiel ao mockup 05-entrar.html). */
export function AuthCard() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const modoParam = searchParams.get('modo');
  const tabParam = searchParams.get('tab');
  const initialMode: AuthMode =
    modoParam === 'redefinir'
      ? 'reset'
      : modoParam === 'esqueci'
        ? 'forgot'
        : modoParam === 'entrar' || tabParam === 'entrar'
          ? 'login'
          : 'signup';

  const [mode, setMode] = useState<AuthMode>(initialMode);
  const [accountType, setAccountType] = useState<AccountType>('seeker');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('');
  const [uf, setUf] = useState('SP');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const configured = isSupabaseConfigured();

  const [checkingSession, setCheckingSession] = useState(configured);
  const [connectedAccount, setConnectedAccount] = useState<ConnectedAccount | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [signingOut, setSigningOut] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [infoMessage, setInfoMessage] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    const supabase = getSupabaseBrowserClient();

    if (!supabase) {
      return;
    }

    const { data: authListener } = supabase.auth.onAuthStateChange((event) => {
      if (!active) return;
      if (event === 'PASSWORD_RECOVERY') {
        setMode('reset');
        setErrorMessage(null);
        setInfoMessage('Link validado! Digite abaixo sua nova senha de acesso.');
      }
    });

    async function checkCurrentSession() {
      if (!supabase) return;
      try {
        const { data } = await supabase.auth.getUser();
        if (!active) return;

        if (data.user) {
          let { data: profile } = await supabase
            .from('profiles')
            .select('full_name, account_type')
            .eq('id', data.user.id)
            .maybeSingle();

          if (!profile) {
            await ensureUserProfile(supabase, data.user);
            const refreshed = await supabase
              .from('profiles')
              .select('full_name, account_type')
              .eq('id', data.user.id)
              .maybeSingle();
            profile = refreshed.data;
          }

          if (!active) return;

          const resolvedType: AccountType =
            profile?.account_type === 'shelter' ||
            data.user.user_metadata?.account_type === 'shelter'
              ? 'shelter'
              : 'seeker';

          const resolvedName =
            profile?.full_name ||
            (typeof data.user.user_metadata?.full_name === 'string'
              ? data.user.user_metadata.full_name
              : '') ||
            data.user.email ||
            'Conta conectada';

          setConnectedAccount({
            email: data.user.email ?? '',
            fullName: resolvedName,
            accountType: resolvedType,
          });
        }
      } catch {
        // Falha silenciosa na checagem inicial permite exibir o formulário normalmente
      } finally {
        if (active) setCheckingSession(false);
      }
    }

    void checkCurrentSession();
    return () => {
      active = false;
      authListener.subscription.unsubscribe();
    };
  }, []);

  function switchMode(nextMode: AuthMode) {
    setMode(nextMode);
    setErrorMessage(null);
    setInfoMessage(null);
    setConfirmPassword('');
  }

  async function handleSignOut() {
    const supabase = getSupabaseBrowserClient();
    if (!supabase) return;

    setSigningOut(true);
    setErrorMessage(null);
    try {
      await supabase.auth.signOut();
      setConnectedAccount(null);
      setInfoMessage('Você saiu da sua conta com segurança.');
    } catch {
      setErrorMessage('Não foi possível encerrar a sessão agora. Tente novamente.');
    } finally {
      setSigningOut(false);
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage(null);
    setInfoMessage(null);

    const supabase = getSupabaseBrowserClient();
    if (!supabase) {
      setErrorMessage(
        'A conexão com o banco ainda não está configurada neste ambiente. Verifique NEXT_PUBLIC_SUPABASE_URL e NEXT_PUBLIC_SUPABASE_ANON_KEY.'
      );
      return;
    }

    const cleanEmail = email.trim().toLowerCase();
    if (mode !== 'reset' && (!cleanEmail || !cleanEmail.includes('@'))) {
      setErrorMessage('Informe um endereço de e-mail válido.');
      return;
    }

    if (mode !== 'forgot' && password.length < 6) {
      setErrorMessage('A senha deve ter pelo menos 6 caracteres.');
      return;
    }

    if (mode === 'reset' && password !== confirmPassword) {
      setErrorMessage('As duas senhas digitadas não conferem.');
      return;
    }

    if (mode === 'signup') {
      if (fullName.trim().length < 2) {
        setErrorMessage('Digite seu nome completo (ou o nome do abrigo) com pelo menos 2 letras.');
        return;
      }
      if (city.trim().length < 2) {
        setErrorMessage('Informe a sua cidade para facilitar conexões próximas.');
        return;
      }
    }

    setSubmitting(true);

    try {
      if (mode === 'forgot') {
        const redirectTo =
          typeof window !== 'undefined'
            ? `${window.location.origin}/entrar?modo=redefinir`
            : undefined;

        const { error } = await supabase.auth.resetPasswordForEmail(cleanEmail, {
          ...(redirectTo ? { redirectTo } : {}),
        });

        if (error) {
          setErrorMessage(translateAuthError(error.message));
          return;
        }

        setPassword('');
        setConfirmPassword('');
        setInfoMessage(
          'Se este e-mail estiver cadastrado, enviamos um link para redefinir sua senha. Confira a caixa de entrada e a pasta de spam.'
        );
        return;
      }

      if (mode === 'reset') {
        const { data: userData } = await supabase.auth.getUser();
        if (!userData.user) {
          setErrorMessage(
            'Este link de redefinição expirou ou é inválido. Solicite um novo link em "Esqueci minha senha".'
          );
          return;
        }

        const { error } = await supabase.auth.updateUser({ password });
        if (error) {
          const msg = error.message.toLowerCase();
          if (msg.includes('different from the old password')) {
            setErrorMessage('Escolha uma nova senha diferente da senha atual.');
          } else {
            setErrorMessage(translateAuthError(error.message));
          }
          return;
        }

        await ensureUserProfile(supabase, userData.user);
        setPassword('');
        setConfirmPassword('');
        router.push('/painel');
        router.refresh();
        return;
      }

      if (mode === 'login') {
        const { data, error } = await supabase.auth.signInWithPassword({
          email: cleanEmail,
          password,
        });

        if (error || !data.user) {
          setErrorMessage(translateAuthError(error?.message ?? 'Invalid login credentials'));
          return;
        }

        const profileResult = await ensureUserProfile(supabase, data.user);
        if (!profileResult.ok) {
          setErrorMessage(profileResult.message);
          return;
        }

        router.push('/painel');
        router.refresh();
        return;
      }

      const emailRedirectTo =
        typeof window !== 'undefined'
          ? `${window.location.origin}/entrar?modo=entrar`
          : undefined;

      // Fluxo de cadastro (Criar conta)
      const { data, error } = await supabase.auth.signUp({
        email: cleanEmail,
        password,
        options: {
          ...(emailRedirectTo ? { emailRedirectTo } : {}),
          data: {
            account_type: accountType,
            full_name: fullName.trim(),
            city: city.trim(),
            state: uf,
          },
        },
      });

      if (error) {
        setErrorMessage(translateAuthError(error.message));
        return;
      }

      if (data.user && data.session) {
        const profileResult = await ensureUserProfile(supabase, data.user, {
          accountType,
          fullName: fullName.trim(),
          city: city.trim(),
          state: uf,
        });

        if (!profileResult.ok) {
          setErrorMessage(profileResult.message);
          return;
        }

        router.push('/painel');
        router.refresh();
        return;
      }

      // Quando a confirmação de e-mail está ativa no Supabase
      setInfoMessage(
        'Conta criada com sucesso! Verifique seu e-mail para confirmar o cadastro e depois acesse a aba "Entrar".'
      );
      setMode('login');
      setPassword('');
    } catch {
      setErrorMessage('Ocorreu um erro inesperado ao comunicar com o servidor. Tente novamente.');
    } finally {
      setSubmitting(false);
    }
  }

  if (checkingSession) {
    return (
      <Card className="mx-auto w-full max-w-[560px]">
        <CardContent className="flex flex-col items-center justify-center gap-3 p-8 text-center">
          <Loader2 className="h-7 w-7 animate-spin text-[#FF6B4A]" aria-hidden="true" />
          <p className="text-sm font-medium text-[#6E678A]">Verificando sua conta...</p>
        </CardContent>
      </Card>
    );
  }

  if (connectedAccount && mode !== 'reset') {
    return (
      <Card className="mx-auto w-full max-w-[560px]">
        <CardContent className="space-y-6 p-6 sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h1 className="font-display text-2xl font-bold text-[#1F1A38] sm:text-[1.75rem]">
                Você já está conectado
              </h1>
              <p className="mt-1 text-sm text-[#6E678A]">
                Sua sessão está ativa e pronta para usar o Adoção Pets.
              </p>
            </div>
            <Badge variant={connectedAccount.accountType === 'shelter' ? 'teal' : 'primary'}>
              {connectedAccount.accountType === 'shelter' ? 'Abrigo/ONG' : 'Pessoa'}
            </Badge>
          </div>

          <div className="rounded-xl border border-[#E8E1D9] bg-[#FFFDF7] p-4">
            <p className="text-base font-semibold text-[#1F1A38]">{connectedAccount.fullName}</p>
            {connectedAccount.email && (
              <p className="mt-0.5 text-sm text-[#6E678A]">{connectedAccount.email}</p>
            )}
          </div>

          {errorMessage && (
            <div
              role="alert"
              className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-3.5 text-sm text-[#DC2626]"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{errorMessage}</span>
            </div>
          )}

          <div className="flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg" className="w-full sm:flex-1">
              <Link href="/painel">Ir para Meu Painel</Link>
            </Button>
            <Button asChild variant="secondary" size="lg" className="w-full sm:flex-1">
              <Link href="/conexoes">Ver minhas conexões</Link>
            </Button>
          </div>

          <div className="border-t border-[#E8E1D9] pt-4 text-center">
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
              Sair desta conta
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="mx-auto w-full max-w-[560px]">
      <CardContent className="p-5 sm:p-8">
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="font-display text-2xl font-bold text-[#1F1A38] sm:text-[1.75rem]">
              {mode === 'forgot'
                ? 'Recuperar senha'
                : mode === 'reset'
                  ? 'Criar nova senha'
                  : 'Entrar ou criar conta'}
            </h1>
            <p className="mt-1 text-sm text-[#6E678A]">
              {mode === 'forgot'
                ? 'Informe o e-mail cadastrado para receber o link de redefinição.'
                : mode === 'reset'
                  ? 'Digite e confirme a sua nova senha de acesso.'
                  : 'Escolha seu perfil para adotar, ajudar ou gerenciar animais.'}
            </p>
          </div>

          {(mode === 'login' || mode === 'signup') && (
            <div
              role="tablist"
              aria-label="Alternar entre entrar e criar conta"
              className="inline-flex self-start rounded-xl border border-[#E8E1D9] bg-[#FFF4E8] p-1"
            >
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'login'}
                onClick={() => switchMode('login')}
                className={`min-h-[38px] cursor-pointer whitespace-nowrap rounded-lg px-4 text-sm font-semibold transition-colors ${
                  mode === 'login'
                    ? 'bg-white text-[#1F1A38] shadow-xs'
                    : 'text-[#6E678A] hover:text-[#1F1A38]'
                }`}
              >
                Entrar
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'signup'}
                onClick={() => switchMode('signup')}
                className={`min-h-[38px] cursor-pointer whitespace-nowrap rounded-lg px-4 text-sm font-semibold transition-colors ${
                  mode === 'signup'
                    ? 'bg-white text-[#1F1A38] shadow-xs'
                    : 'text-[#6E678A] hover:text-[#1F1A38]'
                }`}
              >
                Criar conta
              </button>
            </div>
          )}
        </div>

        {!configured && (
          <div
            role="status"
            className="mb-5 flex items-start gap-2.5 rounded-xl border border-amber-300 bg-[#FFF4E8] p-3.5 text-sm text-[#1F1A38]"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#FF6B4A]" aria-hidden="true" />
            <span>
              O ambiente local ainda está sem as chaves públicas do Supabase configuradas. Assim que
              forem adicionadas no ambiente, o login e o cadastro funcionarão automaticamente.
            </span>
          </div>
        )}

        {errorMessage && (
          <div
            role="alert"
            className="mb-5 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-3.5 text-sm text-[#DC2626]"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{errorMessage}</span>
          </div>
        )}

        {infoMessage && (
          <div
            role="status"
            className="mb-5 flex items-start gap-2.5 rounded-xl border border-[#15B8A6]/40 bg-[#E6FAF7] p-3.5 text-sm text-[#0B7468]"
          >
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{infoMessage}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          {mode === 'signup' && (
            <fieldset className="space-y-2">
              <legend className="text-sm font-semibold text-[#1F1A38]">
                1. Tipo de conta (obrigatório)
              </legend>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  role="radio"
                  aria-checked={accountType === 'seeker'}
                  onClick={() => setAccountType('seeker')}
                  className={`flex cursor-pointer flex-col gap-1.5 rounded-2xl border-2 p-4 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B4A] focus-visible:ring-offset-2 ${
                    accountType === 'seeker'
                      ? 'border-[#FF6B4A] bg-[#FFF0EC]'
                      : 'border-[#E8E1D9] bg-white hover:border-[#FF6B4A]/50'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#1F1A38]">
                      <HeartHandshake className="h-4 w-4 text-[#FF6B4A]" aria-hidden="true" />
                      Quero adotar ou ajudar
                    </span>
                    <Badge variant="primary">Pessoa</Badge>
                  </div>
                  <span className="text-xs leading-relaxed text-[#6E678A]">
                    Crie seu perfil com o que busca e como quer ajudar (adoção, lar temporário,
                    voluntariado ou doação).
                  </span>
                </button>

                <button
                  type="button"
                  role="radio"
                  aria-checked={accountType === 'shelter'}
                  onClick={() => setAccountType('shelter')}
                  className={`flex cursor-pointer flex-col gap-1.5 rounded-2xl border-2 p-4 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#15B8A6] focus-visible:ring-offset-2 ${
                    accountType === 'shelter'
                      ? 'border-[#15B8A6] bg-[#E6FAF7]'
                      : 'border-[#E8E1D9] bg-white hover:border-[#15B8A6]/50'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#1F1A38]">
                      <Home className="h-4 w-4 text-[#15B8A6]" aria-hidden="true" />
                      Represento um abrigo
                    </span>
                    <Badge variant="teal">Abrigo/ONG</Badge>
                  </div>
                  <span className="text-xs leading-relaxed text-[#6E678A]">
                    Publique animais, informe suas necessidades atuais e aprove contatos com
                    segurança.
                  </span>
                </button>
              </div>
            </fieldset>
          )}

          {mode === 'signup' && (
            <div className="space-y-1.5">
              <label htmlFor="auth-fullname" className="block text-sm font-semibold text-[#1F1A38]">
                {accountType === 'shelter' ? 'Nome do abrigo ou ONG' : 'Nome completo'}
              </label>
              <input
                id="auth-fullname"
                name="fullName"
                type="text"
                autoComplete="name"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder={
                  accountType === 'shelter' ? 'Ex.: Abrigo Patinhas do Bem' : 'Ex.: Mariana Oliveira'
                }
                className="min-h-[44px] w-full rounded-xl border border-[#E8E1D9] bg-white px-3.5 py-2.5 text-sm text-[#1F1A38] placeholder:text-[#6E678A]/70 focus:border-[#FF6B4A] focus:outline-none focus:ring-2 focus:ring-[#FF6B4A]/20"
              />
            </div>
          )}

          {mode !== 'reset' && (
            <div className="space-y-1.5">
              <label htmlFor="auth-email" className="block text-sm font-semibold text-[#1F1A38]">
                E-mail
              </label>
              <input
                id="auth-email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="voce@exemplo.com"
                className="min-h-[44px] w-full rounded-xl border border-[#E8E1D9] bg-white px-3.5 py-2.5 text-sm text-[#1F1A38] placeholder:text-[#6E678A]/70 focus:border-[#FF6B4A] focus:outline-none focus:ring-2 focus:ring-[#FF6B4A]/20"
              />
              {mode === 'signup' && (
                <p className="flex items-center gap-1.5 text-xs text-[#6E678A]">
                  <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[#15B8A6]" aria-hidden="true" />
                  Seu e-mail não fica visível publicamente. Só é liberado após aceite do abrigo.
                </p>
              )}
            </div>
          )}

          {mode === 'signup' && (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div className="space-y-1.5 sm:col-span-2">
                <label htmlFor="auth-city" className="block text-sm font-semibold text-[#1F1A38]">
                  Cidade
                </label>
                <input
                  id="auth-city"
                  name="city"
                  type="text"
                  autoComplete="address-level2"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="Ex.: São Paulo"
                  className="min-h-[44px] w-full rounded-xl border border-[#E8E1D9] bg-white px-3.5 py-2.5 text-sm text-[#1F1A38] placeholder:text-[#6E678A]/70 focus:border-[#FF6B4A] focus:outline-none focus:ring-2 focus:ring-[#FF6B4A]/20"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="auth-uf" className="block text-sm font-semibold text-[#1F1A38]">
                  Estado (UF)
                </label>
                <select
                  id="auth-uf"
                  name="uf"
                  value={uf}
                  onChange={(e) => setUf(e.target.value)}
                  className="min-h-[44px] w-full rounded-xl border border-[#E8E1D9] bg-white px-3 py-2.5 text-sm text-[#1F1A38] focus:border-[#FF6B4A] focus:outline-none focus:ring-2 focus:ring-[#FF6B4A]/20"
                >
                  {BRAZIL_STATES.map((stateCode) => (
                    <option key={stateCode} value={stateCode}>
                      {stateCode}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          )}

          {mode !== 'forgot' && (
            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <label htmlFor="auth-password" className="block text-sm font-semibold text-[#1F1A38]">
                  {mode === 'reset' ? 'Nova senha' : 'Senha'}
                </label>
                {mode === 'login' && (
                  <button
                    type="button"
                    onClick={() => switchMode('forgot')}
                    className="cursor-pointer py-1 text-xs font-semibold text-[#FF6B4A] underline-offset-2 hover:underline"
                  >
                    Esqueci minha senha
                  </button>
                )}
              </div>
              <div className="relative">
                <input
                  id="auth-password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete={
                    mode === 'signup' || mode === 'reset' ? 'new-password' : 'current-password'
                  }
                  required
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder={
                    mode === 'signup' || mode === 'reset' ? 'Mínimo de 6 caracteres' : 'Sua senha'
                  }
                  className="min-h-[44px] w-full rounded-xl border border-[#E8E1D9] bg-white py-2.5 pr-11 pl-3.5 text-sm text-[#1F1A38] placeholder:text-[#6E678A]/70 focus:border-[#FF6B4A] focus:outline-none focus:ring-2 focus:ring-[#FF6B4A]/20"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Ocultar senha' : 'Mostrar senha'}
                  className="absolute top-1/2 right-2 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-lg text-[#6E678A] hover:bg-[#FFF4E8] hover:text-[#1F1A38]"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Eye className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>
          )}

          {mode === 'reset' && (
            <div className="space-y-1.5">
              <label
                htmlFor="auth-confirm-password"
                className="block text-sm font-semibold text-[#1F1A38]"
              >
                Confirmar nova senha
              </label>
              <input
                id="auth-confirm-password"
                name="confirmPassword"
                type={showPassword ? 'text' : 'password'}
                autoComplete="new-password"
                required
                minLength={6}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Repita a nova senha"
                className="min-h-[44px] w-full rounded-xl border border-[#E8E1D9] bg-white px-3.5 py-2.5 text-sm text-[#1F1A38] placeholder:text-[#6E678A]/70 focus:border-[#FF6B4A] focus:outline-none focus:ring-2 focus:ring-[#FF6B4A]/20"
              />
            </div>
          )}

          <Button
            type="submit"
            size="lg"
            variant={mode === 'signup' && accountType === 'shelter' ? 'secondary' : 'default'}
            disabled={submitting}
            className="mt-2 w-full"
          >
            {submitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                {mode === 'signup'
                  ? 'Criando sua conta...'
                  : mode === 'forgot'
                    ? 'Enviando link...'
                    : mode === 'reset'
                      ? 'Salvando nova senha...'
                      : 'Entrando...'}
              </>
            ) : mode === 'signup' ? (
              'Criar conta gratuita'
            ) : mode === 'forgot' ? (
              'Enviar link de redefinição'
            ) : mode === 'reset' ? (
              'Salvar nova senha'
            ) : (
              'Entrar na minha conta'
            )}
          </Button>

          <p className="pt-1 text-center text-sm text-[#6E678A]">
            {mode === 'signup' ? (
              <>
                Já possui cadastro?{' '}
                <button
                  type="button"
                  onClick={() => switchMode('login')}
                  className="cursor-pointer font-semibold text-[#FF6B4A] underline-offset-2 hover:underline"
                >
                  Acesse a aba Entrar
                </button>
              </>
            ) : mode === 'forgot' || mode === 'reset' ? (
              <>
                Lembrou sua senha?{' '}
                <button
                  type="button"
                  onClick={() => switchMode('login')}
                  className="cursor-pointer font-semibold text-[#FF6B4A] underline-offset-2 hover:underline"
                >
                  Voltar para Entrar
                </button>
              </>
            ) : (
              <>
                Ainda não tem conta?{' '}
                <button
                  type="button"
                  onClick={() => switchMode('signup')}
                  className="cursor-pointer font-semibold text-[#FF6B4A] underline-offset-2 hover:underline"
                >
                  Crie sua conta gratuita
                </button>
              </>
            )}
          </p>
        </form>
      </CardContent>
    </Card>
  );
}
