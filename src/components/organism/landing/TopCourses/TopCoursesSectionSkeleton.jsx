import SectionHeaderSkeleton from "../SectionHeaderSkeleton";
import TopCoursesCardSkeleton from "../../../molecule/topCoursesCards/TopCoursesCardSkeleton";

export default function TopCoursesSectionSkeleton() {
  return (
    <section className="animate-pulse bg-[url('/Union-light.svg')] bg-cover bg-center pt-10 pb-10 dark:bg-[url('/Union-dark.svg')] sm:pt-22 lg:pt-24">
      <div className="mx-auto mt-30 flex w-full max-w-328 flex-col items-center justify-center">
        <div className="mx-auto w-full max-w-141 px-6">
          <SectionHeaderSkeleton />
        </div>

        <div className="mt-12 grid w-[95%] grid-cols-1 justify-items-center gap-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 3 }).map((_, index) => (
            <TopCoursesCardSkeleton key={index} />
          ))}
        </div>

        <div className="mt-10 h-12 w-52 rounded-4xl bg-[#E4E4E4]" />
      </div>
    </section>
  );
}