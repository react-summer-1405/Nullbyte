
import { useParams } from "react-router-dom";
import useCourseDetails from "../../../../core/hooks/useCourseDetail/useCourseDetails";
import { addCourseLike } from "../../../../core/service/Get";
import { useEffect, useState } from "react";

export default function AboutCourse() {
  const { courseId } = useParams();
  const { data: course, isLoading, isError } = useCourseDetails(courseId);
  const image = course?.imageAddress;
  const [cardImage, setCardImage] = useState("/public/javaScript.jpg");
  console.log("اطلاعات دوره فعلی:", course);
  useEffect(() => {
    let isActive = true;
    const img = new Image();

    img.onload = () => {
      if (isActive) {
        setCardImage(image);
      }
    };

    img.onerror = () => {
      if (isActive) {
        setCardImage("/public/javaScript.jpg");
      }
    };

    if (image) {
      img.src = image;
    }
    return () => {
      isActive = false;
    };
  }, [image]);



  const handleLike = async () => {
    try {
      await addCourseLike(courseId);
      console.log("لایک با موفقیت ثبت شد");
    } catch (error) {
      console.log("ثبت لایک با خطا مواجه شد", error);
    }
  };

  if (isLoading) return <p>در حال دریافت اطلاعات دوره...</p>;

  if (isError || !course) {
    return <p>دریافت اطلاعات دوره با خطا مواجه شد.</p>;
  }

  return (
    <section className="relative about-course h-full ml-0">
      <img
        className="about-course__img"
        src={cardImage}
        alt="درباره دوره"
      />

      <div className="absolute bottom-0 left-0 flex h-[53px] w-[175px] gap-3">
        <div className="flex items-center justify-center gap-3">
          <img
            src="/CourseDetail/like.png"
            className="h-[40px] w-[40px] dark:hidden"
            onClick={handleLike}
            alt="لایک"
          />
          <img
            src="/CourseDetail/like-dark.png"
            className="hidden h-[40px] w-[40px] dark:block"
            alt="لایک"
          />
          <p className="text-[20px] font-bold text-text">
            {course.likeCount ?? 0}
          </p>
        </div>

        <div className="flex items-center justify-center gap-3">
          <img
            src="/CourseDetail/dislike.png"
            className="h-[40px] w-[40px] dark:hidden"
            alt="دیسلایک"
          />
          <img
            src="/CourseDetail/dislike-dark.png"
            className="hidden h-[40px] w-[40px] dark:block"
            alt="دیسلایک"
          />
          <p className="text-[20px] font-bold text-text">
            {course.dislikeCount ?? 0}
          </p>
        </div>
      </div>
    </section>
  );
}
