import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
  AlertCircle,
  ArrowLeft,
  HeartHandshake,
  MapPin,
  PawPrint,
  ShieldCheck,
} from 'lucide-react';
import { ShelterRetryButton } from '@/components/shelters/retry-button';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import {
  fetchShelterById,
  formatShelterLocation,
  SHELTER_NEEDS_META,
} from '@/lib/supabase/shelters';

export const dynamic = 'force-dynamic';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const result = await fetchShelterById(id);

  if (result.status === 'ready') {
    return {
      title: `${result.shelter.name} | Adoção Pets`,
      description: `Conheça o ${result.shelter.name}, veja o que o abrigo precisa hoje e os animais disponíveis para adoção gratuita.`,
    };
  }

  return {
    title: 'Perfil do abrigo | Adoção Pets',
    description: 'Detalhes públicos do abrigo parceiro, necessidades atuais e animais disponíveis.',
  };
}

export default async function ShelterDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const result = await fetchShelterById(id);

  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 sm:py-10">
      <Link
        href="/abrigos"
        className="mb-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#6E678A] transition-colors hover:text-[#1F1A38]"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Voltar para abrigos
      </Link>

      {result.status === 'error' ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center gap-3 p-8 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-red-50 text-[#DC2626]">
              <AlertCircle className="h-6 w-6" aria-hidden="true" />
            </div>
            <h1 className="font-display text-2xl font-bold text-[#1F1A38]">
              Erro ao carregar o perfil do abrigo
            </h1>
            <p className="max-w-md text-sm text-[#6E678A]">{result.errorMessage}</p>
            <ShelterRetryButton />
          </CardContent>
        </Card>
      ) : result.status === 'unconfigured' ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center gap-3 p-8 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FFF4E8] text-[#FF6B4A]">
              <AlertCircle className="h-6 w-6" aria-hidden="true" />
            </div>
            <h1 className="font-display text-2xl font-bold text-[#1F1A38]">
              Conexão com o banco em configuração
            </h1>
            <p className="max-w-md text-sm text-[#6E678A]">
              Adicione as chaves públicas do Supabase neste ambiente para visualizar o perfil deste
              abrigo e seus animais cadastrados.
            </p>
            <Button asChild variant="outline">
              <Link href="/abrigos">Voltar para lista de abrigos</Link>
            </Button>
          </CardContent>
        </Card>
      ) : result.status === 'not_found' ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center gap-3 p-8 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FFF4E8] text-[#FF6B4A]">
              <PawPrint className="h-6 w-6" aria-hidden="true" />
            </div>
            <h1 className="font-display text-2xl font-bold text-[#1F1A38]">
              Abrigo não encontrado
            </h1>
            <p className="max-w-md text-sm text-[#6E678A]">
              Não encontramos um abrigo parceiro com este endereço. Você pode explorar todos os
              abrigos disponíveis na listagem.
            </p>
            <Button asChild>
              <Link href="/abrigos">Explorar abrigos</Link>
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-6">
          {/* Cabeçalho público do abrigo (somente bairro e cidade) */}
          <Card>
            <CardContent className="p-5 sm:p-8">
              <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="teal">Abrigo parceiro</Badge>
                    <Badge variant="neutral">Adoção 100% gratuita</Badge>
                  </div>

                  <h1 className="font-display text-2xl font-bold text-[#1F1A38] sm:text-4xl">
                    {result.shelter.name}
                  </h1>

                  <p className="flex flex-wrap items-center gap-1.5 text-sm text-[#6E678A]">
                    <MapPin className="h-4 w-4 shrink-0 text-[#15B8A6]" aria-hidden="true" />
                    <span className="font-medium text-[#1F1A38]">
                      {formatShelterLocation(result.shelter)}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs text-[#6E678A]">
                      <ShieldCheck className="h-3.5 w-3.5 text-[#15B8A6]" aria-hidden="true" />
                      (endereço completo privado até o aceite)
                    </span>
                  </p>

                  {result.shelter.bio && (
                    <p className="max-w-2xl pt-1 text-sm leading-relaxed text-[#474066] sm:text-base">
                      {result.shelter.bio}
                    </p>
                  )}
                </div>

                <div className="shrink-0">
                  <Button asChild size="lg" className="w-full md:w-auto">
                    <Link href={`/conexoes?abrigo=${result.shelter.id}`}>
                      <HeartHandshake className="h-5 w-5" aria-hidden="true" />
                      Tenho interesse em ajudar
                    </Link>
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* O que este abrigo precisa hoje */}
          <Card className="bg-[#FFF4E8]">
            <CardContent className="space-y-3 p-5 sm:p-7">
              <h2 className="font-display text-xl font-bold text-[#1F1A38] sm:text-2xl">
                O que este abrigo precisa hoje
              </h2>

              <div className="flex flex-wrap gap-2">
                {result.shelter.needs.length > 0 ? (
                  result.shelter.needs.map((needKey) => {
                    const meta = SHELTER_NEEDS_META[needKey];
                    return (
                      <Badge key={needKey} variant={meta.variant}>
                        {meta.label}
                      </Badge>
                    );
                  })
                ) : (
                  <Badge variant="primary">Adotantes</Badge>
                )}
              </div>

              {result.shelter.description && (
                <p className="text-sm leading-relaxed text-[#474066]">
                  {result.shelter.description}
                </p>
              )}
            </CardContent>
          </Card>

          {/* Grade com animais cadastrados pelo abrigo */}
          <div className="space-y-4 pt-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-display text-2xl font-bold text-[#1F1A38]">
                Animais cadastrados por este abrigo
              </h2>
              <span className="text-sm text-[#6E678A]">
                {result.shelter.animals.length}{' '}
                {result.shelter.animals.length === 1
                  ? 'animal disponível'
                  : 'animais disponíveis'}
              </span>
            </div>

            {result.shelter.animals.length === 0 ? (
              <Card>
                <CardContent className="flex flex-col items-center justify-center gap-2 p-8 text-center">
                  <PawPrint className="h-7 w-7 text-[#15B8A6]" aria-hidden="true" />
                  <h3 className="font-display text-lg font-semibold text-[#1F1A38]">
                    Nenhum animal disponível no momento
                  </h3>
                  <p className="max-w-md text-sm text-[#6E678A]">
                    Você ainda pode ajudar este abrigo com lar temporário, voluntariado ou doações
                    clicando em &ldquo;Tenho interesse em ajudar&rdquo; acima.
                  </p>
                </CardContent>
              </Card>
            ) : (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {result.shelter.animals.map((animal) => (
                  <Card
                    key={animal.id}
                    className="flex flex-col overflow-hidden transition-shadow hover:shadow-md"
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#FFF4E8]">
                      {animal.photoUrl ? (
                        <Image
                          src={animal.photoUrl}
                          alt={animal.photoAlt}
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          className="object-cover"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center text-[#6E678A]">
                          <PawPrint className="h-10 w-10" aria-hidden="true" />
                        </div>
                      )}
                      <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                        <Badge variant="neutral">{animal.speciesLabel}</Badge>
                        <Badge variant="teal">{animal.sizeLabel}</Badge>
                      </div>
                    </div>

                    <CardContent className="flex flex-1 flex-col justify-between gap-3 p-5">
                      <div>
                        <div className="flex items-baseline justify-between gap-2">
                          <h3 className="font-display text-xl font-bold text-[#1F1A38]">
                            {animal.name}
                          </h3>
                          <span className="text-xs font-medium text-[#6E678A]">
                            {animal.ageLabel}
                          </span>
                        </div>

                        {animal.healthLabels.length > 0 && (
                          <p className="mt-1.5 text-xs text-[#6E678A]">
                            {animal.healthLabels.join(' • ')}
                          </p>
                        )}
                      </div>

                      <Button asChild className="mt-1 w-full">
                        <Link href={`/animais/${animal.id}`}>Ver ficha</Link>
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
