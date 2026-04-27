export default function Loading() {
  return (
    <div className="section-shell py-14">
      <div className="grid gap-6">
        <div className="h-8 w-44 animate-pulse rounded-full bg-[#e5e8df]" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <div key={index} className="overflow-hidden rounded-3xl border border-[#e1e5dc] bg-white shadow-sm">
              <div className="aspect-[4/5] animate-pulse bg-[#eef2e8]" />
              <div className="space-y-3 p-5">
                <div className="h-4 w-24 animate-pulse rounded-full bg-[#e5e8df]" />
                <div className="h-6 w-3/4 animate-pulse rounded-full bg-[#e5e8df]" />
                <div className="h-10 w-full animate-pulse rounded-full bg-[#e5e8df]" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
