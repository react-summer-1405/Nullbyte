import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export default function AboutCourse() {
  const { courseId } = useParams();
  const [course, setCourse] = useState(null);

  useEffect(() => {
    fetch(
      `https://fe-api.hexorix.net/Home/GetCourseDetails?CourseId=${courseId}`
    )
      .then((response) => response.json())
      .then((data) => setCourse(data));
  }, [courseId]);

  if (!course) return null;

  return (
    <section className="relative about-course  h-full ml-0">
      <img
        className="about-course__img"
        src={
          "/public/CourseDetail/CourseDetail-img.jpg"
        }
        alt="درباره دوره"
      />

      <div className="absolute bottom-0 left-3 flex h-[53px] w-[175px] gap-3">
        <div className="flex items-center justify-center gap-3">
          <img
            src="/CourseDetail/like.png"
            className="h-[40px] w-[40px] dark:hidden"
            alt="لایک"
          />
          <img
            src="/CourseDetail/like-dark.png"
            className="hidden h-[40px] w-[40px] dark:block"
            alt="لایک"
          />
          <p className="text-[20px] font-bold text-text-h1">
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
          <p className="text-[20px] font-bold text-text-h1">
            {course.dislikeCount ?? 0}
          </p>
        </div>
      </div>
    </section>
  );
}