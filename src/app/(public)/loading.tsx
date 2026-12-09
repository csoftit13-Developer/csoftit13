export default function PublicLoading() {
  return (
    <div className="bg-white min-h-[60vh]">
      <div className="h-1 w-full bg-[#EFF6FF] overflow-hidden">
        <div className="h-full w-1/3 bg-[#2563EB] animate-pulse rounded-r-full" />
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-6">
        <div className="h-6 w-36 rounded-full bg-[#EFF6FF] animate-pulse" />
        <div className="h-10 w-2/3 rounded-xl bg-[#F4F7FA] animate-pulse" />
        <div className="h-5 w-1/2 rounded-lg bg-[#F4F7FA] animate-pulse" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="h-52 rounded-2xl bg-[#F4F7FA] border border-[#E2E8F0] animate-pulse"
            />
          ))}
        </div>
      </div>
    </div>
  );
}
