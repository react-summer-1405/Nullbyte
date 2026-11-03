import LastedNewsCardSkeleton from "../../../molecule/lastedNewsCards/LastedNewsCardSkeleton";

export default function LastedNewsSectionSkeleton() {
  return (
    <div className="mt-12 flex w-full animate-pulse flex-col items-center justify-center gap-10 min-[1000px]:flex-row min-[1000px]:gap-5">
      {Array.from({ length: 3 }).map((_, index) => (
        <LastedNewsCardSkeleton key={index} />
      ))}
    </div>
  );
}