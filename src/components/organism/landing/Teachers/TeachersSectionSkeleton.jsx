import SectionHeaderSkeleton from "../SectionHeaderSkeleton";
import Button from "../../../atom/button/Button";

export default function TeachersSectionSkeleton() {
  return (
    <section className="h-full w-full animate-pulse bg-background-default px-5 pt-20 sm:pt-22 lg:px-16 lg:pt-24">
      <div className="mx-auto mt-5 flex w-full max-w-328 flex-col items-center">
        <div className="w-full max-w-141 px-6">
          <SectionHeaderSkeleton />
        </div>

        <div className="mt-12 flex w-full flex-wrap justify-center gap-6">
          {Array.from({ length: 3 }).map((_, index) => (
            <div
              key={index}
              className="flex w-full max-w-[280px] flex-col items-center rounded-3xl bg-[#E4E4E4] p-5"
            >
              <div className="size-28 rounded-full bg-[#D5D5D5]" />

              <div className="mt-5 h-5 w-36 rounded-lg bg-[#D5D5D5]" />

              <div className="mt-3 h-4 w-24 rounded-lg bg-[#D5D5D5]" />

              <div className="mt-6 h-10 w-32 rounded-xl bg-[#D5D5D5]" />
            </div>
          ))}
        </div>

        <Button
            theme="light_default_primary"
            className="!mx-0 !mb-0 mt-2  rounded-4xl   lg:mt-4 px-10 py-4 animate-pulse "
        >
            <p className="  w-[100px] h-4 bg-[#E4E4E4] rounded-2xl animate-pulse "> </p>
        </Button>
      </div>
    </section>
  );
}
