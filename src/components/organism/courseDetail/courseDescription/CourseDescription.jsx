
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Button from "../../../atom/button/Button";

export default function AboutCourse() {
  const { courseId } = useParams();
  const [course, setCourse] = useState(null);
  const [isExpanded, setIsExpanded] = useState(false);

  useEffect(() => {
    fetch(
      `https://fe-api.hexorix.net/Home/GetCourseDetails?CourseId=${encodeURIComponent(courseId)}`
    )
      .then((res) => {
        if (!res.ok) throw new Error("خطا در دریافت اطلاعات");
        return res.json();
      })
      .then((data) => setCourse(data))
      .catch((err) => console.error(err));
  }, [courseId]);

  if (!course) {
    return (
      <p className="py-5 text-center text-form-text-caption">
        در حال دریافت اطلاعات دوره...
      </p>
    );
  }

  return (
    <section className="relative about-course h-full ml-0">
      <div className="mb-10 flex flex-col gap-5 max-[800px]:hidden">
        <p className="min-[640px]:text-[24px] min-[1024px]:text-[32px] font-bold text-text-h1">
          {course.title}
        </p>

        <p className="text-[16px] font-normal text-form-text-caption">
          {course.miniDescribe || ""}
        </p>
      </div>

      <div className="flex flex-col gap-5 rounded-[32px] max-[900px]:hidden">
        <p className="mr-10 min-[640px]:text-[24px] min-[1024px]:text-[32px] font-bold text-text-h1">
          توضیحات
        </p>

        <div
          className={`relative flex flex-col overflow-hidden rounded-[32px] bg-form-background px-10 pt-10 pb-30 transition-[max-height] duration-1000 ease-in-out shadow-[0px_50px_100px_0px_rgba(72,72,72,0.16)] ${
            isExpanded ? "max-h-[5000px]" : "max-h-[500px]"
          }`}
        >
          <div className="flex flex-col gap-5">
            <p className="text-[21px] font-normal leading-9 text-form-text-caption whitespace-pre-line">
              {course.describe || "توضیحاتی برای این دوره ثبت نشده است."}
            </p>

            {course.imageAddress && (
              <img
                src={course.imageAddress}
                alt={course.title || "تصویر دوره"}
                className="mr-20 w-[60%] rounded-2xl"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
              />
            )}
          </div>

          {!isExpanded && (
            <>
              <div
                className="pointer-events-none absolute inset-0 z-10 rounded-[32px] dark:hidden"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(0,0,0,0) 38%, #FFFFFF 100%)",
                }}
              />

              <div
                className="pointer-events-none absolute inset-0 z-10 hidden rounded-[32px] dark:block"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(0,0,0,0) 38%, rgba(123,123,123,1) 100%)",
                }}
              />
            </>
          )}

          <Button
            onClick={() => setIsExpanded(!isExpanded)}
            theme="light_default_bordered"
            className="absolute bottom-5 left-1/2 z-20 flex -translate-x-1/2 items-center !mx-0 mt-16 rounded-4xl border-[1.5px] text-base font-semibold max-[500px]:text-[11px] lg:mt-10"
          >
            {isExpanded ? "نمایش کمتر" : "شروع یادگیری"}
            <img
              src="/CourseDetail/left-icon.png"
              alt=""
              className="mx-3 h-[12px] w-[12px]"
            />
          </Button>
        </div>
      </div>
    </section>
  );
}
