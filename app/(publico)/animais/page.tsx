import { Suspense } from 'react';
import type { Metadata } from 'next';
import { AnimalsCatalog, AnimalsCatalogSkeleton } from '@/components/animals/animals-catalog';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Animais para adoção — Adoção Pets',
  description:
    'Filtre cães e gatos por cidade, espécie ou porte para conhecer animais disponíveis em abrigos parceiros.',
};

interface AnimalsSearchParams {
  cidade?: string | string[];
  especie?: string | string[];
  porte?: string | string[];
}

function pickSingleParam(value: string | string[] | undefined): string {
  return Array.isArray(value) ? (value[0] ?? '') : (value ?? '');
}

export default async function AnimalsListPage({
  searchParams,
}: {
  searchParams: Promise<AnimalsSearchParams>;
}) {
  const resolved = await searchParams;
  const filters = {
    city: pickSingleParam(resolved.cidade),
    species: pickSingleParam(resolved.especie),
    size: pickSingleParam(resolved.porte),
  };

  return (
    <section className="py-9 md:py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-6">
          <h1 className="font-display text-3xl font-semibold tracking-tight text-[#1F1A38] md:text-4xl">
            Encontre um novo amigo
          </h1>
          <p className="mt-2 text-base text-[#474066]">
            Filtre por cidade, espécie ou porte para conhecer animais de abrigos verificados.
          </p>
        </div>

        <Suspense fallback={<AnimalsCatalogSkeleton />}>
          <AnimalsCatalog filters={filters} />
        </Suspense>
      </div>
    </section>
  );
}
