import SectionHeaderSkeleton from "../SectionHeaderSkeleton";

export default function PopularCategoriesSkeleton() {
  return (
    <section
      dir="rtl"
      className="overflow-hidden py-15 text-[#222] dark:text-white animate-pulse"
    >
      <div className="mx-auto mb-20 w-full max-w-141 px-0">
        <SectionHeaderSkeleton />
      </div>

      <div className="relative flex w-[110%] -rotate-5 gap-[10px]">
        {[0, 1].map((row) => (
          <div key={row} className="flex w-max gap-2 py-1">
            {Array.from({ length: 6 }).map((_, index) => (
              <div
                key={index}
                className="flex h-[40px] w-[150px] shrink-0 items-center gap-3 rounded-full bg-[#E4E4E4] px-4"
              >
                <div className="size-7 shrink-0 rounded-full bg-[#CDCDCD]" />
                <div className="h-4 w-20 rounded-lg bg-[#CDCDCD]" />
              </div>
            ))}
          </div>
        ))}
      </div>

      <div className="relative -right-[8%] mt-3 flex w-[110%] rotate-[-5deg] gap-[10px]">
        {[0, 1].map((row) => (
          <div key={row} className="flex w-max gap-2 py-1">
            {Array.from({ length: 6 }).map((_, index) => (
              <div
                key={index}
                className="flex h-[40px] w-[150px] shrink-0 items-center gap-3 rounded-full bg-[#E4E4E4] px-4"
              >
                <div className="size-7 shrink-0 rounded-full bg-[#CDCDCD]" />
                <div className="h-4 w-20 rounded-lg bg-[#CDCDCD]" />
              </div>
            ))}
          </div> 
        ))}
      </div>
    </section>
  );
}