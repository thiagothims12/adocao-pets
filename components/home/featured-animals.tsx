import Image from 'next/image';
import Link from 'next/link';
import { AlertCircle, PawPrint } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { RetryFeaturedAnimalsButton } from '@/components/home/retry-button';
import { fetchFeaturedAnimals, type FeaturedAnimal } from '@/lib/supabase/public';

/** Placeholder de carregamento (skeleton) para a grade de animais em destaque. */
export function FeaturedAnimalsSkeleton() {
  return (
    <div
      className="grid grid-cols-1 gap-6 md:grid-cols-3"
      aria-busy="true"
      aria-label="Carregando animais em destaque"
    >
      {[0, 1, 2].map((item) => (
        <Card key={item} className="overflow-hidden">
          <div className="aspect-[4/3] w-full animate-pulse bg-[#F4F0EA]" />
          <CardContent className="space-y-3 p-5">
            <div className="h-5 w-1/2 animate-pulse rounded bg-[#F4F0EA]" />
            <div className="h-4 w-2/3 animate-pulse rounded bg-[#F4F0EA]" />
            <div className="h-4 w-1/3 animate-pulse rounded bg-[#F4F0EA]" />
            <div className="h-11 w-full animate-pulse rounded-xl bg-[#F4F0EA]" />
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

function FeaturedAnimalCard({ animal }: { animal: FeaturedAnimal }) {
  const locationText = animal.neighborhood
    ? `${animal.city} • ${animal.neighborhood}`
    : animal.city;

  return (
    <Card className="flex flex-col overflow-hidden transition hover:border-[#FF6B4A]/40 hover:shadow-md">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#FFF4E8]">
        {animal.photoUrl ? (
          <Image
            src={animal.photoUrl}
            alt={animal.photoAlt}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-[#6E678A]">
            <PawPrint className="h-8 w-8 text-[#FF6B4A]" aria-hidden="true" />
            <span className="text-xs font-medium">Foto em breve</span>
          </div>
        )}
        <div className="absolute left-3 top-3 flex flex-wrap gap-2">
          <Badge variant="neutral">{animal.speciesLabel}</Badge>
          <Badge variant="teal">{animal.sizeLabel}</Badge>
        </div>
      </div>

      <CardContent className="flex flex-1 flex-col p-5">
        <div className="flex items-baseline justify-between gap-2">
          <h3 className="font-display text-xl font-semibold text-[#1F1A38]">{animal.name}</h3>
          <span className="shrink-0 text-xs font-medium text-[#6E678A]">{animal.ageLabel}</span>
        </div>

        <p className="mt-1 text-sm text-[#6E678A]">{locationText}</p>
        <p className="mt-2.5 text-sm font-semibold text-[#1F1A38]">{animal.shelterName}</p>

        <div className="mt-auto pt-4">
          <Button asChild className="w-full">
            <Link href={`/animais/${animal.id}`}>Ver ficha</Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

/** Lista até 3 animais disponíveis do Supabase com estados de vazio e erro tratados. */
export async function FeaturedAnimals() {
  const result = await fetchFeaturedAnimals(3);

  if (result.status === 'error') {
    return (
      <div
        role="alert"
        className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#DC2626]/30 bg-[#FEF2F2] p-6 sm:flex-row sm:items-center"
      >
        <div className="flex items-start gap-3">
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#DC2626]" aria-hidden="true" />
          <div>
            <p className="font-semibold text-[#1F1A38]">Ops! Não foi possível carregar os animais</p>
            <p className="mt-1 text-sm text-[#474066]">{result.errorMessage}</p>
          </div>
        </div>
        <RetryFeaturedAnimalsButton />
      </div>
    );
  }

  if (result.status === 'empty') {
    return (
      <Card className="border-dashed bg-[#FFFDF7]">
        <CardContent className="flex flex-col items-center p-8 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FFF4E8] text-[#FF6B4A]">
            <PawPrint className="h-6 w-6" aria-hidden="true" />
          </div>
          <h3 className="mt-4 font-display text-xl font-semibold text-[#1F1A38]">
            Ainda não há animais cadastrados por aqui
          </h3>
          <p className="mt-2 max-w-md text-sm text-[#474066]">
            {result.configured
              ? 'Os abrigos parceiros estão preparando os primeiros perfis. Enquanto isso, conheça os abrigos ou cadastre sua ONG.'
              : 'O catálogo de animais aparecerá automaticamente aqui assim que os dados iniciais do banco forem conectados.'}
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <Button asChild variant="outline">
              <Link href="/abrigos">Conhecer abrigos</Link>
            </Button>
            <Button asChild variant="secondary">
              <Link href="/entrar">Cadastrar abrigo</Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
      {result.animals.map((animal) => (
        <FeaturedAnimalCard key={animal.id} animal={animal} />
      ))}
    </div>
  );
}
