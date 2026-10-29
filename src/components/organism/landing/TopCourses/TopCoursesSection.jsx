import { useEffect, useState } from "react";
import Button from "../../../atom/button/Button";
import TopCoursesCard from "../../../molecule/topCoursesCards/TopCoursesCard";
import SectionHeader from "../SectionHeader";
import useTopCourses from "../../../../core/hooks/useTopCourses";
import TopCoursesSectionSkeleton from "./TopCoursesSectionSkeleton";

export default function TopCoursesSection() {
  const { data, isPending, isError, error } = useTopCourses();
  const [showSkeleton, setShowSkeleton] = useState(true);

  const courses = Array.isArray(data) ? data : [];

  useEffect(() => {
    if (isPending || isError) return;

    const timer = setTimeout(() => {
      setShowSkeleton(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, [isPending, isError]);

  if (showSkeleton || isPending || isError) {
    if (isError) {
      console.error("خطا در دریافت برترین دوره‌ها:", error);
    }

    return <TopCoursesSectionSkeleton />;
  }

  return (
    <section className="bg-[url('/Union-light.svg')] bg-cover bg-center pt-10 pb-10 dark:bg-[url('/Union-dark.svg')] sm:pt-22 lg:pt-24">
      <div className="mx-auto mt-30 flex w-full max-w-328 flex-col items-center justify-center">
        <div className="mx-auto w-full max-w-141 px-6">
          <SectionHeader
            title="برترین دوره ها"
            description=""
            img={true}
          />
        </div>

        <div className="mt-12 grid w-[95%] grid-cols-1 justify-items-center gap-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {courses.map((course) => (
            <TopCoursesCard
              key={course.courseId}
              title={course.title}
              rating={course.courseRate?.avg ?? course.courseRate ?? 0}
              status={course.statusName}
              teacher={course.teacherName}
              image={
                course.imageAddress ||
                course.tumbImageAddress ||
                "/Css3.jpg"
              }
              views={course.currentRegistrants}
              price={course.cost}
            />
          ))}
        </div>

        <div className="ml-[50%] mt-10">
          <Button
            theme="light_default_primary"
            className="!mx-0 !mb-40 rounded-4xl px-4 py-4 text-base font-semibold hover:bg-primary-hover max-[500px]:text-[12px]"
          >
            دوست داری بیشتر ببینی
          </Button>
        </div>
      </div>
    </section>
  );
}