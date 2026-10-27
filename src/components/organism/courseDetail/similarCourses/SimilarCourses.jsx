
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import CoursesItemsCard from "../../../molecule/courseCards/CoursesItemsCard";
import SectionHeader from "../../landing/SectionHeader";
import { getCourses } from "../../../../core/service/Get";

export default function SimilarCourses() {
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const data = await getCourses({
          RowsOfPage: 9,
          PageNumber: 1,
        });

        setCourses(data.courseFilterDtos.slice(0, 6));
      } catch (error) {
        console.log("دریافت دوره‌های مشابه با خطا مواجه شد:", error);
      }
    };

    fetchCourses();
  }, []);

  return (
    <section className="w-full bg-background-default px-5 pt-15 sm:pt-10 lg:pt-10">
      <div className="flex w-full flex-col items-center">
        <div className="mx-auto w-full max-w-141 px-6">
          <SectionHeader
            title="دوره های مشابه"
            description=""
            img={true}
          />
        </div>

        <div className="mt-7 grid w-[95%] grid-cols-1 justify-items-center gap-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3 max-[450px]:grid">
          {courses.map((course) => (
            <Link
              key={course.courseId}
              to={`/course/${course.courseId}`}
              className="block w-full"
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
          ))}
        </div>
      </div>
    </section>
  );
}
