
import Button from "../../../atom/button/Button";
import TopCoursesCard from "../../../molecule/topCoursesCards/TopCoursesCard";
import TopCoursesCardSkeleton from "../../../molecule/topCoursesCards/TopCoursesCardSkeleton";
import SectionHeader from "../SectionHeader";
import useTopCourses from "../../../../core/hooks/useTopCourses";
import { useTranslation } from "react-i18next";

export default function TopCoursesSection() {
  const { t } = useTranslation("topCoursesSection");

  const { data, isPending, isError, error } = useTopCourses();

  const courses = Array.isArray(data) ? data : [];

  if (isError) {
    console.error("خطا در دریافت برترین دوره‌ها:", error);
  }

  return (
    <section className=" w-full overflow-hidden ">
      <div className="max-[600px]:w-[1000px] flex items-center   bg-[url('/Union.png')]  dark:bg-[url('/Union(1).png')] bg-[10%_50%] bg-[length:100%_100%]  bg-no-repeat ">
        <div className=" mx-auto  my-40 max-[1500px]:my-20 flex w-full max-[600px]:pr-155 max-w-328 flex-col items-center justify-center  ">
          <div className=" mx-auto w-full max-w-141 px-6 mt-20">
            <SectionHeader
              title={t("title")}
              description=""
              img={true}
            />
          </div>

          <div className="mt-12 grid w-[95%] grid-cols-1 justify-items-center gap-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {isPending || isError
              ? Array.from({ length: 3 }).map((_, index) => (
                  <TopCoursesCardSkeleton key={index} />
                ))
              : courses
                  .slice(3, 9)
                  .map((course) => (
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

          <div className="ml-[50%] mt-10 ">
            <Button
              theme="light_default_primary"
              className="!mx-0 !mb-0 rounded-4xl px-4 py-4 text-base font-semibold hover:bg-primary-hover max-[500px]:text-[12px]"
            >
              {t("button")}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
