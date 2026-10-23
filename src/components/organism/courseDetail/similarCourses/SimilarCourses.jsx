import { useEffect, useState } from "react";
import CoursesItemsCard from "../../../molecule/courseCards/CoursesItemsCard";
// import NewCoursesData from "./NewCoursesData";
import { Link } from "react-router-dom";
import SectionHeader from "../../landing/SectionHeader";

export default function SimilarCourses() {
  const [courses, setCourses] = useState([]);
  useEffect(() => {
  fetch(
    "https://fe-api.hexorix.net/Home/GetCoursesWithPagination?RowsOfPage=9&PageNumber=1"
  )
    .then((response) => response.json())
    .then((data) => {
     console.log("اطلاعات دوره‌ها:", data.courseFilterDtos);
      setCourses(data.courseFilterDtos.slice(0, 6));
    })

}, []);
  return (
    <section className=" w-full bg-background-default px-5 pt-15 sm:pt-10 lg:pt-10 ">
      <div className="flex w-full flex-col items-center ">
      <div className="mx-auto w-full max-w-141  px-6">
          <SectionHeader
            title="   دوره های مشابه"
            description=""
            img={true}
          ></SectionHeader>
        </div>

        <div className=" w-[95%] mt-7 grid grid-cols-1 gap-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3 justify-items-center max-[450px]:grid">
            {courses.map((course) => (
            <Link
            key={course.courseId}
            to={`/course/${course.courseId}`}
            className="block w-full"
          >             
                <CoursesItemsCard
                  key={course.courseId}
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