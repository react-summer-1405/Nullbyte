import { Link, useParams } from "react-router-dom";
import CoursesItemsCard from "../../../molecule/courseCards/CoursesItemsCard";
import SectionHeader from "../../landing/SectionHeader";
import useSimilarCourses from "../../../../core/hooks/useCourseDetail/useSimilarCourses";
import CardDefaultSkeleton from "../../courses/content/courseList/courseCard/CardDefaultSkeleton";

export default function SimilarCourses() {
  const { courseId } = useParams();

  const {
    data: courses = [],
    isLoading,
    isFetching,
    isError,
  } = useSimilarCourses(courseId);
  const showSkeleton = isLoading || isFetching;

  return (
    <section className="w-full bg-background-default px-5 pt-15 sm:pt-10 lg:pt-10 ">
      <div className="flex w-full flex-col items-center">
        <div className="mx-auto w-full max-w-141 px-6">
          <SectionHeader title="دوره های مشابه" description="" img={true} />
        </div>

        <div className="mt-5 flex w-[100%] h-[550px] max-[400px]:h-[auto] flex-wrap justify-center gap-5  overflow-hidden max-[400px]:overflow-visible">
          {showSkeleton ? (
            (courses.length > 0 ? courses : Array(3).fill(null)).map(
              (_, index) => <CardDefaultSkeleton key={index} />,
            )
          ) : isError ? (
            <p>دریافت دوره‌های مشابه با خطا مواجه شد.</p>
          ) : courses.length === 0 ? (
            <p>دوره مشابهی پیدا نشد.</p>
          ) : (
            courses.slice(0, 9).map((course) => (
              <Link
                key={course.courseId}
                to={`/course/${course.courseId}`}
                className="mt-20 "
              >
                <CoursesItemsCard
                  title={course.title}
                  courseRate={course.courseRate?.avg}
                  description={course.describe}
                  teacher={course.teacherName}
                  image={course.tumbImageAddress || course.imageAddress}
                  views={course.currentRegistrants}
                  price={course.cost}
                  newPrice={course.cost}
                />
              </Link>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
