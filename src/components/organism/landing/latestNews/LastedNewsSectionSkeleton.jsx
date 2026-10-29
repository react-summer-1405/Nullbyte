import SectionHeaderSkeleton from "../SectionHeaderSkeleton";
import LastedNewsCardSkeleton from "../../../molecule/lastedNewsCards/LastedNewsCardSkeleton";

export default function LastedNewsSectionSkeleton() {
  return (
    <section className="h-full w-full animate-pulse bg-background-default pt-10">
      <div className="mx-auto mt-10 flex w-full max-w-328 flex-col items-center justify-center">
        <div className="mx-auto w-full max-w-141 px-6">
          <SectionHeaderSkeleton />
        </div>

        <div className="mt-16 flex gap-[8px] lg:mt-10">
          {Array.from({ length: 3 }).map((_, index) => (
            <div
              key={index}
              className="h-11 w-24 rounded-4xl bg-[#E4E4E4] max-[500px]:w-20"
            />
          ))}
        </div>

        <div className="mt-12 flex w-full flex-col items-center justify-center gap-10 min-[1000px]:flex-row min-[1000px]:gap-5">
          {Array.from({ length: 3 }).map((_, index) => (
            <LastedNewsCardSkeleton key={index} />
          ))}
        </div>

        <div className="mt-16 h-12 w-52 rounded-4xl bg-[#E4E4E4] lg:mt-10" />
      </div>
    </section>
  );
}