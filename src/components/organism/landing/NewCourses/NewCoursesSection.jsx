
import { useEffect, useState } from "react";

import useCourses from "../../../../core/hooks/useCourses";
import ItemCardSkeleton from "../../../molecule/courseCards/ItemCardSkeleton";
import SliderCardSkeleton from "../../../molecule/courseCards/SliderCardSkeleton";
import CourseCard from "../../../molecule/courseCards/CourseCard";
import CoursesItemsCard from "../../../molecule/courseCards/CoursesItemsCard";
import SectionHeader from "../SectionHeader";

import { Link } from "react-router-dom";

import "swiper/css";
import "swiper/css/pagination";

import { Autoplay, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

export default function NewCoursesSection() {
  const { data, isPending, isError } = useCourses();

  const courses = data?.courseFilterDtos ?? [];


  const [sliderKey, setSliderKey] = useState(0);


  useEffect(() => {
    const handleLanguageChange = () => {
      setSliderKey((prev) => prev + 1);
    };

    window.addEventListener(
      "gtranslate-language-changed",
      handleLanguageChange
    );

    return () => {
      window.removeEventListener(
        "gtranslate-language-changed",
        handleLanguageChange
      );
    };
  }, []);

  return (
    <section className="w-full bg-background-default px-5 pt-15 sm:pt-10 lg:pt-10">
      <div className="flex w-full flex-col items-center gap-4">
        <div className="h-[103px] w-full max-w-141">
          <SectionHeader
            title="جدیدترین دوره های آنلاین"
            description="محبوب ترین دوره های آموزشی نویسندگان متخصص ما را بررسی کنید."
          />
        </div>


        <div className="block h-auto w-full max-w-271.5 max-[600px]:hidden">
          {isPending || isError ? (
            <SliderCardSkeleton />
          ) : (
            <Swiper
              key={`${courses.length}-${sliderKey}`}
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
              className="mySwiper"
            >
              {courses.slice(0, 10).map((course) => (
                <SwiperSlide key={course.courseId}>
                  <Link
                    to={`/course/${course.courseId}`}
                    className="block w-full"
                  >
                    <CourseCard
                      title={course.title}
                      description={
                        course.miniDescribe || course.describe
                      }
                      price={course.cost}
                      newPrice={course.cost}
                      image={
                        course.tumbImageAddress ||
                        course.imageAddress ||
                        "/javaScript.jpg"
                      }
                    />
                  </Link>
                </SwiperSlide>
              ))}
            </Swiper>
          )}
        </div>


        <div className="mt-12 p-5 hidden w-[95%] grid-cols-1 justify-items-center gap-8 gap-y-14 max-[600px]:grid lg:grid-cols-3 sm:grid-cols-1">
          {isPending || isError
            ? Array.from({ length: 3 }).map((_, index) => (
                <ItemCardSkeleton key={index} />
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
                    image={
                      course.tumbImageAddress ||
                      course.imageAddress
                    }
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
