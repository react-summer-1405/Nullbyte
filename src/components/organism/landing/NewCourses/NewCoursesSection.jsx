import { useEffect, useState } from "react";
import useCourses from "../../../../core/hooks/useCourses";
import CourseCardSkeleton from "../../../molecule/courseCards/CourseCardSkeleton";
import CourseCard from "../../../molecule/courseCards/CourseCard";
import CoursesItemsCard from "../../../molecule/courseCards/CoursesItemsCard";
// import NewCoursesData from "./NewCoursesData";

import SectionHeader from "../SectionHeader";
import { Link } from "react-router-dom";
import "swiper/css";
import "swiper/css/pagination";

import { Autoplay, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

export default function NewCoursesSection() {
  const { data, isPending, isError } = useCourses();
  const courses = data?.courseFilterDtos ?? [];
  const [showSkeleton, setShowSkeleton] = useState(true);

  useEffect(() => {
    if (!isPending && !isError) {
      const timer = setTimeout(() => {
        setShowSkeleton(false);
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, [isPending, isError]);


  return (
    <section className=" w-full bg-background-default px-5 pt-15 sm:pt-10 lg:pt-10 ">
      <div className="flex w-full flex-col items-center gap-4">
        <div className="h-[103px] w-full max-w-141">
          <SectionHeader
            title="جدیدترین دوره های آنلاین"
            description="محبوب ترین دوره های آموزشی نویسندگان متخصص ما را بررسی کنید."
          />
        </div>

        <div className="block h-auto w-full max-w-271.5 max-[600px]:hidden">
          <Swiper
            modules={[Autoplay, Pagination]}
            slidesPerView={1}
            spaceBetween={20}
            loop={true}
            key={courses.length}
            speed={800}
            autoplay={{
              delay: 2500,
              disableOnInteraction: false,
              pauseOnMouseEnter: false,
            }}
            pagination={{
              clickable: true,
            }}
            onSwiper={(swiper) => {
              console.log("Autoplay enabled:", swiper.params.autoplay);
              console.log("Autoplay running:", swiper.autoplay.running);
            }}
            className="mySwiper"
          >
            {courses.slice(0, 10).map((course) => (
              <SwiperSlide key={course.courseId}>
                <Link
                  key={course.courseId}
                  to={`/course/${course.courseId}`}
                  className="block w-full"
                >
                  <CourseCard
                    title={course.title}
                    description={course.miniDescribe || course.describe}
                    price={course.cost}
                    newPrice={course.cost}
                    image={course.tumbImageAddress || course.imageAddress || '/public/javaScript.jpg'}
                  />
                </Link>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
        <div className="hidden w-[95%] mt-12 grid grid-cols-1 gap-8 gap-y-14 sm:grid-cols-1 lg:grid-cols-3 justify-items-center max-[600px]:grid">
          {showSkeleton || isPending || isError
            ? Array.from({ length: 3 }).map((_, index) => (
              <CourseCardSkeleton key={index} />
            ))
            : courses.map((course) => (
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