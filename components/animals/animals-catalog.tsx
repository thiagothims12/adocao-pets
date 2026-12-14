import Image from 'next/image';
import Link from 'next/link';
import { AlertCircle, PawPrint } from 'lucide-react';
import { AnimalsFilterBar } from '@/components/animals/animals-filter-bar';
import { RetryAnimalsButton } from '@/components/animals/retry-button';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import {
  fetchAnimalsList,
  type AnimalCardItem,
  type AnimalsFilterParams,
} from '@/lib/supabase/animals';

/** Placeholder de carregamento para a barra de filtros e grade de animais. */
export function AnimalsCatalogSkeleton() {
  return (
    <div aria-busy="true" aria-label="Carregando lista de animais">
      <Card className="mb-6">
        <CardContent className="grid grid-cols-1 gap-3 p-5 md:grid-cols-[1.4fr_1fr_1fr_auto]">
          <div className="h-11 animate-pulse rounded-xl bg-[#F4F0EA]" />
          <div className="h-11 animate-pulse rounded-xl bg-[#F4F0EA]" />
          <div className="h-11 animate-pulse rounded-xl bg-[#F4F0EA]" />
          <div className="h-11 w-full animate-pulse rounded-xl bg-[#F4F0EA] md:w-28" />
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {[0, 1, 2].map((item) => (
          <Card key={item} className="overflow-hidden">
            <div className="aspect-[4/3] w-full animate-pulse bg-[#F4F0EA]" />
            <CardContent className="space-y-3 p-5">
              <div className="h-5 w-1/2 animate-pulse rounded bg-[#F4F0EA]" />
              <div className="h-4 w-2/3 animate-pulse rounded bg-[#F4F0EA]" />
              <div className="h-4 w-3/4 animate-pulse rounded bg-[#F4F0EA]" />
              <div className="h-11 w-full animate-pulse rounded-xl bg-[#F4F0EA]" />
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

function AnimalCatalogCard({ animal }: { animal: AnimalCardItem }) {
  const locationText = animal.neighborhood
    ? `${animal.city} • ${animal.neighborhood}`
    : animal.city;

  return (
    <Card className="flex flex-col overflow-hidden transition hover:border-[#FF6B4A]/40 hover:shadow-md">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#FFF4E8]">
        {animal.coverPhotoUrl ? (
          <Image
            src={animal.coverPhotoUrl}
            alt={animal.coverPhotoAlt}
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
          <h2 className="font-display text-xl font-semibold text-[#1F1A38]">{animal.name}</h2>
          <span className="shrink-0 text-xs font-medium text-[#6E678A]">{animal.ageLabel}</span>
        </div>

        <p className="mt-1 text-sm text-[#6E678A]">{locationText}</p>

        <p className="mt-2.5 text-sm text-[#474066]">
          Abrigo:{' '}
          <Link
            href={`/abrigos/${animal.shelterId}`}
            className="font-semibold text-[#0F9183] underline underline-offset-2 hover:text-[#1F1A38]"
          >
            {animal.shelterName}
          </Link>
        </p>

        <div className="mt-auto pt-4">
          <Button asChild className="w-full">
            <Link href={`/animais/${animal.id}`}>Ver ficha</Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

/** Catálogo público de animais com filtros e estados obrigatórios (vazio e erro). */
export async function AnimalsCatalog({ filters }: { filters: AnimalsFilterParams }) {
  const result = await fetchAnimalsList(filters);
  const initialCity = filters.city?.trim() ?? '';
  const initialSpecies = filters.species?.trim() ?? '';
  const initialSize = filters.size?.trim() ?? '';
  const hasActiveFilters = Boolean(initialCity || initialSpecies || initialSize);

  return (
    <div>
      <AnimalsFilterBar
        key={`${initialCity}|${initialSpecies}|${initialSize}`}
        availableCities={result.availableCities}
        initialCity={initialCity}
        initialSpecies={initialSpecies}
        initialSize={initialSize}
      />

      {result.status === 'error' ? (
        <div
          role="alert"
          className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#DC2626]/30 bg-[#FEF2F2] p-6 sm:flex-row sm:items-center"
        >
          <div className="flex items-start gap-3">
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#DC2626]" aria-hidden="true" />
            <div>
              <p className="font-semibold text-[#1F1A38]">
                Não foi possível carregar os animais
              </p>
              <p className="mt-1 text-sm text-[#474066]">{result.errorMessage}</p>
            </div>
          </div>
          <RetryAnimalsButton />
        </div>
      ) : result.status === 'empty' ? (
        <div className="rounded-2xl border border-dashed border-[#E8E1D9] bg-[#FFF4E8] p-8 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-[#FF6B4A] shadow-sm">
            <PawPrint className="h-6 w-6" aria-hidden="true" />
          </div>
          <h2 className="mt-4 font-display text-xl font-semibold text-[#1F1A38]">
            {hasActiveFilters
              ? 'Nenhum animal encontrado com esses filtros'
              : 'Nenhum animal disponível no momento'}
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-[#474066]">
            {hasActiveFilters
              ? 'Tente ampliar a cidade ou limpar os filtros ativos para ver mais animais.'
              : result.configured
                ? 'Os abrigos parceiros estão preparando os primeiros perfis para adoção.'
                : 'O catálogo será exibido aqui assim que a conexão com o banco de dados for configurada.'}
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            {hasActiveFilters ? (
              <Button asChild variant="outline">
                <Link href="/animais">Limpar filtros</Link>
              </Button>
            ) : (
              <>
                <Button asChild variant="outline">
                  <Link href="/abrigos">Ver abrigos</Link>
                </Button>
                <Button asChild variant="secondary">
                  <Link href="/entrar">Cadastrar abrigo</Link>
                </Button>
              </>
            )}
          </div>
        </div>
      ) : (
        <>
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <span className="text-sm text-[#6E678A]">
              {result.animals.length === 1
                ? 'Mostrando 1 animal disponível'
                : `Mostrando ${result.animals.length} animais disponíveis`}
            </span>
            <Badge variant="teal">Adoção gratuita</Badge>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {result.animals.map((animal) => (
              <AnimalCatalogCard key={animal.id} animal={animal} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
