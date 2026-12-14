import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { AlertCircle, ArrowLeft, Lock, UserRound } from 'lucide-react';
import { RetrySeekerButton } from '@/components/seekers/retry-button';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { fetchSeekerProfileById } from '@/lib/supabase/seekers';

export const dynamic = 'force-dynamic';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const result = await fetchSeekerProfileById(id);
  if (result.status !== 'ready') {
    return { title: 'Perfil da Pessoa — Adoção Pets' };
  }

  return {
    title: `${result.profile.fullName} — Perfil da Pessoa — Adoção Pets`,
    description: `Perfil de ${result.profile.fullName} em ${result.profile.city}: o que busca e como quer ajudar abrigos.`,
  };
}

export default async function SeekerProfilePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const result = await fetchSeekerProfileById(id);

  if (result.status === 'error') {
    return (
      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <Link
            href="/animais"
            className="mb-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#6E678A] hover:text-[#1F1A38]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Voltar para animais
          </Link>

          <div
            role="alert"
            className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#DC2626]/30 bg-[#FEF2F2] p-6 sm:flex-row sm:items-center"
          >
            <div className="flex items-start gap-3">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#DC2626]" aria-hidden="true" />
              <div>
                <h1 className="font-display text-xl font-semibold text-[#1F1A38]">
                  Erro ao carregar perfil
                </h1>
                <p className="mt-1 text-sm text-[#474066]">{result.errorMessage}</p>
              </div>
            </div>
            <RetrySeekerButton />
          </div>
        </div>
      </section>
    );
  }

  if (result.status === 'not_found') {
    return (
      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <Card className="border-dashed bg-[#FFF4E8]">
            <CardContent className="flex flex-col items-center p-8 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-[#FF6B4A] shadow-sm">
                <UserRound className="h-6 w-6" aria-hidden="true" />
              </div>
              <h1 className="mt-4 font-display text-2xl font-semibold text-[#1F1A38]">
                Perfil da pessoa não encontrado
              </h1>
              <p className="mt-2 max-w-md text-sm text-[#474066]">
                {result.configured
                  ? 'Este perfil pode não existir ou pertencer a uma conta de abrigo.'
                  : 'Conecte o banco de dados para visualizar perfis de pessoas cadastradas.'}
              </p>
              <div className="mt-5 flex flex-wrap justify-center gap-3">
                <Button asChild>
                  <Link href="/animais">Explorar animais</Link>
                </Button>
                <Button asChild variant="outline">
                  <Link href="/abrigos">Ver abrigos</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    );
  }

  const { profile } = result;
  const locationText = profile.state ? `${profile.city} — ${profile.state}` : profile.city;
  const hasPreferences =
    profile.lookingForSpeciesLabels.length > 0 ||
    profile.lookingForSizeLabels.length > 0 ||
    Boolean(profile.housingNotes);

  return (
    <section className="py-9 md:py-12">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        {/* Cabeçalho do perfil */}
        <Card className="mb-5">
          <CardContent className="p-6">
            <div className="flex flex-wrap items-center gap-4 sm:gap-5">
              {profile.avatarUrl ? (
                <div className="relative h-18 w-18 shrink-0 overflow-hidden rounded-full border-2 border-[#FF6B4A] bg-[#FFF0EC]">
                  <Image
                    src={profile.avatarUrl}
                    alt={`Foto de perfil de ${profile.fullName}`}
                    fill
                    sizes="72px"
                    className="object-cover"
                  />
                </div>
              ) : (
                <div
                  aria-hidden="true"
                  className="flex h-18 w-18 shrink-0 items-center justify-center rounded-full border-2 border-[#FF6B4A] bg-[#FFF0EC] font-display text-2xl font-bold text-[#FF6B4A]"
                >
                  {profile.initials}
                </div>
              )}

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2.5">
                  <h1 className="font-display text-2xl font-semibold text-[#1F1A38] md:text-3xl">
                    {profile.fullName}
                  </h1>
                  <Badge variant="teal">Perfil de Pessoa</Badge>
                </div>

                <p className="mt-1 text-sm font-medium text-[#6E678A]">{locationText}</p>
                <p className="mt-2.5 text-base leading-relaxed text-[#474066]">{profile.bio}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* O que busca + Como quer ajudar */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <Card>
            <CardContent className="p-6">
              <Badge variant="primary">Preferências</Badge>
              <h2 className="mt-2.5 font-display text-xl font-semibold text-[#1F1A38]">
                O que busca
              </h2>
              <p className="mt-1.5 text-sm text-[#474066]">
                Perfil de animal compatível com sua rotina:
              </p>

              {hasPreferences ? (
                <div className="mt-4 flex flex-wrap gap-2">
                  {profile.lookingForSpeciesLabels.length > 0 && (
                    <Badge variant="neutral">
                      Espécie: {profile.lookingForSpeciesLabels.join(', ')}
                    </Badge>
                  )}
                  {profile.lookingForSizeLabels.length > 0 && (
                    <Badge variant="neutral">
                      Porte: {profile.lookingForSizeLabels.join(' ou ')}
                    </Badge>
                  )}
                  {profile.housingNotes && (
                    <p className="mt-1 w-full rounded-xl border border-[#E8E1D9] bg-[#FFFDF7] p-3 text-sm text-[#474066]">
                      {profile.housingNotes}
                    </p>
                  )}
                </div>
              ) : (
                <p className="mt-4 text-sm text-[#6E678A]">
                  Preferências de espécie e porte ainda não informadas.
                </p>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <Badge variant="teal">Disponibilidade</Badge>
              <h2 className="mt-2.5 font-display text-xl font-semibold text-[#1F1A38]">
                Como quer ajudar
              </h2>
              <p className="mt-1.5 text-sm text-[#474066]">
                Formas pelas quais pode contribuir com abrigos:
              </p>

              {profile.offers.length > 0 ? (
                <div className="mt-4 flex flex-wrap gap-2">
                  {profile.offers.map((offer) => (
                    <Badge
                      key={offer.key}
                      variant={
                        offer.key === 'adotar' || offer.key === 'lar_temporario'
                          ? 'teal'
                          : offer.key === 'voluntariado'
                            ? 'primary'
                            : 'neutral'
                      }
                    >
                      {offer.label}
                    </Badge>
                  ))}
                </div>
              ) : (
                <p className="mt-4 text-sm text-[#6E678A]">
                  Formas de ajuda ainda não informadas neste perfil.
                </p>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Aviso de privacidade */}
        <div className="mt-5 flex items-start gap-3 rounded-2xl border border-[#15B8A6]/30 bg-[#E6FAF7] p-4 sm:items-center">
          <Lock className="mt-0.5 h-5 w-5 shrink-0 text-[#0F9183] sm:mt-0" aria-hidden="true" />
          <p className="text-sm leading-relaxed text-[#474066]">
            <strong className="text-[#1F1A38]">Privacidade protegida:</strong> E-mail e telefone não
            ficam públicos neste perfil. Seus dados de contato só aparecem para o abrigo após você
            enviar interesse e o abrigo aceitar a conexão.
          </p>
        </div>
      </div>
    </section>
  );
}
