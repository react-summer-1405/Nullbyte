import { useEffect, useState } from "react";
import CourseCard from "../../../molecule/courseCards/CourseCard";
import CoursesItemsCard from "../../../molecule/courseCards/CoursesItemsCard";
// import NewCoursesData from "./NewCoursesData";

import SectionHeader from "../SectionHeader";

import "swiper/css";
import "swiper/css/pagination";

import { Autoplay, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

export default function NewCoursesSection() {
  const [courses, setCourses] = useState([]);
  useEffect(() => {
  fetch(
    "https://fe-api.hexorix.net/Home/GetCoursesWithPagination?RowsOfPage=9&PageNumber=1"
  )
    .then((response) => response.json())
    .then((data) => {
     console.log("اطلاعات دوره‌ها:", data.courseFilterDtos);
      setCourses(data.courseFilterDtos.slice(3, 6));
    })
    .catch((error) => {
      console.error("خطا در دریافت دوره‌ها:", error);
    });
}, []);
  return (
    <section className=" w-full bg-background-default px-5 pt-15 sm:pt-10 lg:pt-10 ">
      <div className="flex w-full flex-col items-center gap-4">
        <div className="h-[103px] w-full max-w-141">
          <SectionHeader
            title="جدیدترین دوره های آنلاین"
            description="محبوب ترین دوره های آموزشی نویسندگان متخصص ما را بررسی کنید."
          />
        </div>

        <div className="block h-auto w-full max-w-271.5 max-[450px]:hidden">
          <Swiper
            modules={[Autoplay, Pagination]}
            slidesPerView={1}
            spaceBetween={20}
            loop={true}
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
            <SwiperSlide>
              <CourseCard />
            </SwiperSlide>

            <SwiperSlide>
              <CourseCard />
            </SwiperSlide>

            <SwiperSlide>
              <CourseCard />
            </SwiperSlide>
          </Swiper>
        </div>
        <div className="hidden w-[95%] mt-12 grid grid-cols-1 gap-8 gap-y-14 sm:grid-cols-1 lg:grid-cols-3 justify-items-center max-[450px]:grid">
            {courses.map((course) => (
                <CoursesItemsCard
                  key={course.courseId}
                  title={course.title}
                  description={course.describe}
                  teacher={course.teacherName}
                  image={course.tumbImageAddress || course.imageAddress}
                  views={course.currentRegistrants}
                  price={course.cost}
                  newPrice={course.cost}
                />
              ))}
                  
        </div>
        
      </div>
    </section>
  );
}