import { Card, CardContent } from '@/components/ui/card';

export default function AnimalDetailLoading() {
  return (
    <section className="py-8">
      <div className="mx-auto max-w-6xl px-4 sm:px-6" aria-busy="true" aria-label="Carregando ficha">
        <div className="mb-4 h-5 w-36 animate-pulse rounded bg-[#F4F0EA]" />
        <div className="grid grid-cols-1 gap-7 md:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
          <div className="space-y-5">
            <div className="aspect-[4/3] w-full animate-pulse rounded-2xl bg-[#F4F0EA]" />
            <Card>
              <CardContent className="space-y-3 p-6">
                <div className="h-8 w-44 animate-pulse rounded bg-[#F4F0EA]" />
                <div className="h-6 w-72 animate-pulse rounded bg-[#F4F0EA]" />
                <div className="h-20 w-full animate-pulse rounded bg-[#F4F0EA]" />
              </CardContent>
            </Card>
          </div>
          <div className="hidden md:block">
            <Card>
              <CardContent className="space-y-3 p-6">
                <div className="h-6 w-40 animate-pulse rounded bg-[#F4F0EA]" />
                <div className="h-16 w-full animate-pulse rounded bg-[#F4F0EA]" />
                <div className="h-12 w-full animate-pulse rounded-xl bg-[#F4F0EA]" />
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
