import { Card, CardContent } from '@/components/ui/card';

export default function ConnectionsLoading() {
  return (
    <section className="py-9 md:py-12">
      <div
        className="mx-auto max-w-6xl space-y-4 px-4 sm:px-6"
        aria-busy="true"
        aria-label="Carregando conexões"
      >
        <div className="h-9 w-48 animate-pulse rounded-lg bg-[#F4F0EA]" />
        <div className="h-5 w-80 animate-pulse rounded bg-[#F4F0EA]" />
        <Card>
          <CardContent className="space-y-3 p-6">
            <div className="h-6 w-36 animate-pulse rounded-full bg-[#F4F0EA]" />
            <div className="h-6 w-2/3 animate-pulse rounded bg-[#F4F0EA]" />
            <div className="h-10 w-full animate-pulse rounded-xl bg-[#F4F0EA]" />
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
