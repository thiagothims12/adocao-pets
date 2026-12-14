import { AnimalsCatalogSkeleton } from '@/components/animals/animals-catalog';

export default function AnimalsListLoading() {
  return (
    <section className="py-9 md:py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-6 space-y-2">
          <div className="h-9 w-72 animate-pulse rounded-lg bg-[#F4F0EA]" />
          <div className="h-5 w-full max-w-md animate-pulse rounded bg-[#F4F0EA]" />
        </div>
        <AnimalsCatalogSkeleton />
      </div>
    </section>
  );
}
