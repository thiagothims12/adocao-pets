import { Card, CardContent } from '@/components/ui/card';

export default function SeekerProfileLoading() {
  return (
    <section className="py-9 md:py-12">
      <div
        className="mx-auto max-w-4xl px-4 sm:px-6"
        aria-busy="true"
        aria-label="Carregando perfil da pessoa"
      >
        <Card className="mb-5">
          <CardContent className="flex flex-wrap items-center gap-5 p-6">
            <div className="h-18 w-18 shrink-0 animate-pulse rounded-full bg-[#F4F0EA]" />
            <div className="flex-1 space-y-2.5">
              <div className="h-7 w-52 animate-pulse rounded bg-[#F4F0EA]" />
              <div className="h-4 w-36 animate-pulse rounded bg-[#F4F0EA]" />
              <div className="h-10 w-full animate-pulse rounded bg-[#F4F0EA]" />
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {[0, 1].map((item) => (
            <Card key={item}>
              <CardContent className="space-y-3 p-6">
                <div className="h-6 w-28 animate-pulse rounded-full bg-[#F4F0EA]" />
                <div className="h-6 w-40 animate-pulse rounded bg-[#F4F0EA]" />
                <div className="h-12 w-full animate-pulse rounded bg-[#F4F0EA]" />
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
