import Button from "../../../atom/button/Button";
import TopCoursesCard from "../../../molecule/topCoursesCards/TopCoursesCard";
import SectionHeader from "../SectionHeader";
import useTopCourses from "../../../../core/hooks/useTopCourses";

export default function TopCoursesSection() {
  const { data, isPending, isError, error } = useTopCourses();

  const courses = Array.isArray(data) ? data : [];

  if (isPending) {
    return (
      <section className="bg-[url('../../../../../public/Union-light.svg')] dark:bg-[url('../../../../../public/Union-dark.svg')] pt-10 sm:pt-22 lg:pt-24 pb-10 bg-cover bg-center">
        <div className="mx-auto mt-30 flex w-full max-w-328 flex-col items-center justify-center">
          <SectionHeader
            title="برترین دوره ها"
            description=""
            img={true}
          />
          <p className="mt-8">در حال دریافت اطلاعات دوره‌ها...</p>
        </div>
      </section>
    );
  }

  if (isError) {
    console.error("خطا در دریافت برترین دوره‌ها:", error);

    return (
      <section className="bg-background-default py-10">
        <p className="text-center">
          دریافت اطلاعات برترین دوره‌ها با خطا مواجه شد.
        </p>
      </section>
    );
  }

  return (
    <section
      className="
        bg-[url('../../../../../public/Union-light.svg')]
        dark:bg-[url('../../../../../public/Union-dark.svg')]
        pt-10 sm:pt-22 lg:pt-24 pb-10 bg-cover bg-center
      "
    >
      <div className="mx-auto mt-30 flex w-full max-w-328 flex-col items-center justify-center">
        <div className="mx-auto w-full max-w-141 px-6">
          <SectionHeader
            title="برترین دوره ها"
            description=""
            img={true}
          />
        </div>

        <div className="w-[95%] mt-12 grid grid-cols-1 gap-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3 justify-items-center">
          {courses.map((course) => (
            <TopCoursesCard
              key={course.courseId}
              title={course.title}
              rating={course.courseRate?.avg ?? course.courseRate ?? 0}
              status={course.statusName}
              teacher={course.teacherName}
              image={course.imageAddress || course.tumbImageAddress || "/public/Css3.jpg"}
              views={course.currentRegistrants}
              price={course.cost}
            />
          ))}
        </div>

        <div className="ml-[50%] mt-10">
          <Button
            theme="light_default_primary"
            className="!mx-0 !mb-40 text-base rounded-4xl hover:bg-primary-hover font-semibold px-4 max-[500px]:text-[12px] py-4 text-md"
          >
            دوست داری بیشتر ببینی
          </Button>
        </div>
      </div>
    </section>
  );
}
