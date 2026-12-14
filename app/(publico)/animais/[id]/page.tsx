import type { Metadata } from 'next';
import Link from 'next/link';
import { AlertCircle, ArrowLeft, Info, PawPrint } from 'lucide-react';
import { AnimalGallery } from '@/components/animals/animal-gallery';
import { RetryAnimalsButton } from '@/components/animals/retry-button';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { fetchAnimalById } from '@/lib/supabase/animals';

export const dynamic = 'force-dynamic';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const result = await fetchAnimalById(id);
  if (result.status !== 'ready') {
    return { title: 'Ficha do animal — Adoção Pets' };
  }

  return {
    title: `${result.animal.name} — Ficha do Animal — Adoção Pets`,
    description: `${result.animal.name}, ${result.animal.speciesLabel.toLowerCase()} em ${result.animal.city}, sob cuidado de ${result.animal.shelterName}.`,
  };
}

export default async function AnimalDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const result = await fetchAnimalById(id);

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
                  Erro ao carregar a ficha
                </h1>
                <p className="mt-1 text-sm text-[#474066]">{result.errorMessage}</p>
              </div>
            </div>
            <RetryAnimalsButton />
          </div>
        </div>
      </section>
    );
  }

  if (result.status === 'not_found') {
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

          <Card className="border-dashed bg-[#FFF4E8]">
            <CardContent className="flex flex-col items-center p-8 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-[#FF6B4A] shadow-sm">
                <PawPrint className="h-6 w-6" aria-hidden="true" />
              </div>
              <h1 className="mt-4 font-display text-2xl font-semibold text-[#1F1A38]">
                Ficha do animal não encontrada
              </h1>
              <p className="mt-2 max-w-md text-sm text-[#474066]">
                {result.configured
                  ? 'Este animal pode já ter sido adotado ou o endereço informado não existe.'
                  : 'Conecte o banco de dados para carregar fichas reais de animais cadastrados.'}
              </p>
              <div className="mt-5 flex flex-wrap justify-center gap-3">
                <Button asChild>
                  <Link href="/animais">Ver animais disponíveis</Link>
                </Button>
                <Button asChild variant="outline">
                  <Link href="/abrigos">Conhecer abrigos</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    );
  }

  const { animal } = result;
  const locationText = animal.neighborhood
    ? `${animal.city} • ${animal.neighborhood}`
    : animal.city;
  const shelterLocation = [animal.neighborhood, animal.city, animal.state]
    .filter(Boolean)
    .join(', ');
  const interestHref = `/conexoes?animal=${encodeURIComponent(animal.id)}&abrigo=${encodeURIComponent(animal.shelterId)}`;

  return (
    <section className="pb-28 pt-6 md:pb-14 md:pt-8">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Link
          href="/animais"
          className="mb-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#6E678A] transition-colors hover:text-[#1F1A38]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Voltar para animais
        </Link>

        <div className="grid grid-cols-1 gap-7 md:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] md:items-start">
          {/* Coluna principal */}
          <div className="flex flex-col gap-5">
            <AnimalGallery animalName={animal.name} photos={animal.photos} />

            <Card>
              <CardContent className="p-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h1 className="font-display text-3xl font-semibold text-[#1F1A38]">
                    {animal.name}
                  </h1>
                  <Badge variant={animal.status === 'disponivel' ? 'teal' : 'neutral'}>
                    {animal.statusLabel}
                  </Badge>
                </div>

                <div className="mt-3 flex flex-wrap gap-2">
                  <Badge variant="neutral">{animal.speciesLabel}</Badge>
                  <Badge variant="neutral">Porte {animal.sizeLabel}</Badge>
                  <Badge variant="neutral">{animal.ageLabel}</Badge>
                  <Badge variant="neutral">{locationText}</Badge>
                </div>

                <div className="mt-5 border-t border-[#E8E1D9] pt-4">
                  <h2 className="font-sans text-sm font-bold text-[#1F1A38]">
                    Saúde e convivência
                  </h2>
                  {animal.healthTags.length > 0 ? (
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {animal.healthTags.map((tag, index) => (
                        <Badge key={tag} variant={index < 2 ? 'teal' : 'primary'}>
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  ) : (
                    <p className="mt-1.5 text-sm text-[#6E678A]">
                      Consulte o abrigo responsável para detalhes de vacinação e adaptação.
                    </p>
                  )}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h2 className="font-display text-2xl font-semibold text-[#1F1A38]">
                  Sobre o animal
                </h2>
                <p className="mt-2.5 whitespace-pre-line text-base leading-relaxed text-[#474066]">
                  {animal.description}
                </p>
              </CardContent>
            </Card>

            {/* Abrigo responsável */}
            <Card className="transition hover:border-[#FF6B4A]/40 hover:shadow-md">
              <CardContent className="p-6">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#6E678A]">
                      Abrigo responsável
                    </p>
                    <h2 className="mt-1 font-display text-xl font-semibold text-[#1F1A38]">
                      {animal.shelterName}
                    </h2>
                    <p className="mt-1 text-sm text-[#6E678A]">
                      {shelterLocation || 'Localização privada'} (endereço completo privado)
                    </p>
                  </div>
                  <Button asChild variant="outline" size="sm">
                    <Link href={`/abrigos/${animal.shelterId}`}>Ver abrigo</Link>
                  </Button>
                </div>

                {animal.shelterNeedsLabels.length > 0 && (
                  <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-[#E8E1D9] bg-[#FFF4E8] p-3.5 text-sm text-[#474066]">
                    <Info
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#FF6B4A]"
                      aria-hidden="true"
                    />
                    <p>
                      <strong className="text-[#1F1A38]">O que este abrigo precisa hoje:</strong>{' '}
                      {animal.shelterNeedsLabels.join(', ')}.
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Coluna lateral desktop */}
          <aside className="hidden md:sticky md:top-24 md:block">
            <Card>
              <CardContent className="p-6">
                <h2 className="font-display text-xl font-semibold text-[#1F1A38]">
                  Quer adotar {animal.name}?
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#474066]">
                  Ao enviar interesse, {animal.shelterName} recebe seu perfil (o que você busca e
                  oferece) e decide liberar o contato.
                </p>
                <Button asChild size="lg" className="mt-5 w-full">
                  <Link href={interestHref}>Tenho interesse</Link>
                </Button>
                <p className="mt-3 text-xs leading-relaxed text-[#6E678A]">
                  Exige confirmação de 18+ anos. Seu contato só aparece após aceite do abrigo.
                </p>
              </CardContent>
            </Card>
          </aside>
        </div>
      </div>

      {/* CTA fixo no rodapé do celular */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-[#E8E1D9] bg-white/95 px-4 py-3 backdrop-blur md:hidden">
        <div className="mx-auto max-w-md">
          <Button asChild size="lg" className="w-full">
            <Link href={interestHref}>Tenho interesse</Link>
          </Button>
          <p className="mt-1.5 text-center text-xs text-[#6E678A]">
            Exige confirmação de 18+ anos. Seu contato só aparece após aceite do abrigo.
          </p>
        </div>
      </div>
    </section>
  );
}
