export default function SheltersListLoading() {
  return (
    <section
      className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 sm:py-12"
      aria-busy="true"
      aria-label="Carregando lista de abrigos"
    >
      <div className="mb-6 space-y-2">
        <div className="h-9 w-72 animate-pulse rounded-xl bg-[#E8E1D9]" />
        <div className="h-5 w-full max-w-md animate-pulse rounded-lg bg-[#F4F0EA]" />
      </div>

      <div className="mb-6 rounded-2xl border border-[#E8E1D9] bg-white p-6">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="h-11 animate-pulse rounded-xl bg-[#F4F0EA]" />
          <div className="h-11 animate-pulse rounded-xl bg-[#F4F0EA]" />
          <div className="h-11 animate-pulse rounded-xl bg-[#F4F0EA]" />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3].map((item) => (
          <div
            key={item}
            className="space-y-4 rounded-2xl border border-[#E8E1D9] bg-white p-6"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-2">
                <div className="h-6 w-44 animate-pulse rounded-lg bg-[#E8E1D9]" />
                <div className="h-4 w-32 animate-pulse rounded-md bg-[#F4F0EA]" />
              </div>
              <div className="h-6 w-20 animate-pulse rounded-full bg-[#F4F0EA]" />
            </div>
            <div className="space-y-2">
              <div className="h-4 w-full animate-pulse rounded-md bg-[#F4F0EA]" />
              <div className="h-4 w-5/6 animate-pulse rounded-md bg-[#F4F0EA]" />
            </div>
            <div className="flex gap-2">
              <div className="h-6 w-20 animate-pulse rounded-full bg-[#FFF0EC]" />
              <div className="h-6 w-24 animate-pulse rounded-full bg-[#E6FAF7]" />
            </div>
            <div className="h-11 w-full animate-pulse rounded-xl bg-[#F4F0EA]" />
          </div>
        ))}
      </div>
    </section>
  );
}
