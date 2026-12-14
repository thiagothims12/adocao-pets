export default function ShelterDetailLoading() {
  return (
    <section
      className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 sm:py-10"
      aria-busy="true"
      aria-label="Carregando perfil do abrigo"
    >
      <div className="mb-5 h-5 w-36 animate-pulse rounded-md bg-[#E8E1D9]" />

      <div className="mb-6 space-y-4 rounded-2xl border border-[#E8E1D9] bg-white p-6 sm:p-8">
        <div className="h-6 w-32 animate-pulse rounded-full bg-[#E6FAF7]" />
        <div className="h-9 w-72 animate-pulse rounded-xl bg-[#E8E1D9]" />
        <div className="h-5 w-64 animate-pulse rounded-md bg-[#F4F0EA]" />
        <div className="h-16 w-full max-w-2xl animate-pulse rounded-lg bg-[#F4F0EA]" />
      </div>

      <div className="mb-6 space-y-3 rounded-2xl border border-[#E8E1D9] bg-[#FFF4E8] p-6">
        <div className="h-7 w-64 animate-pulse rounded-lg bg-[#E8E1D9]" />
        <div className="flex gap-2">
          <div className="h-6 w-24 animate-pulse rounded-full bg-white" />
          <div className="h-6 w-28 animate-pulse rounded-full bg-white" />
          <div className="h-6 w-20 animate-pulse rounded-full bg-white" />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3].map((item) => (
          <div
            key={item}
            className="overflow-hidden rounded-2xl border border-[#E8E1D9] bg-white"
          >
            <div className="aspect-[4/3] w-full animate-pulse bg-[#F4F0EA]" />
            <div className="space-y-3 p-5">
              <div className="h-6 w-32 animate-pulse rounded-lg bg-[#E8E1D9]" />
              <div className="h-4 w-44 animate-pulse rounded-md bg-[#F4F0EA]" />
              <div className="h-11 w-full animate-pulse rounded-xl bg-[#F4F0EA]" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
