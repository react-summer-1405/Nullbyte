import { useEffect, useState } from "react";
import StarRating from "../../../organism/courseDetail/sideBar/StarRating";
import Button from "../../../atom/button/Button";

export default function SideBar({ courseId }) {
  const [course, setCourse] = useState(null);

  useEffect(() => {
    if (!courseId) return;

    fetch(
      `https://fe-api.hexorix.net/Home/GetCourseDetails?CourseId=${courseId}`
    )
      .then((res) => res.json())
      .then((data) => setCourse(data));
  }, [courseId]);

  if (!course) return null;


const info = [
  ["دانشجویان", course.studentCount ?? 0, "student"],
  [
    "وضعیت",
    course.courseStatusName || course.statusName || "نامشخص",
    "detail",
  ],
  [
    "شروع",
    course.startTime
      ? new Date(course.startTime).toLocaleDateString("fa-IR")
      : "مشخص نشده",
    "start",
  ],
  [
    "پایان",
    course.endTime
      ? new Date(course.endTime).toLocaleDateString("fa-IR")
      : "مشخص نشده",
    "end",
  ],
];

  return (
    <section className="z-51 flex h-auto flex-col gap-8 min-[600px]:w-[350px] lg:w-[400px]">
      <div className="flex h-auto w-full flex-col items-center justify-center rounded-[20px] bg-form-background px-7 shadow-card">
        <h1 className="py-5 text-[22px] font-bold text-text-h1">
          {course.title}
        </h1>

        {info.map(([title, value, icon]) => (
          <div
            key={title}
            className="flex h-[70px] w-full items-center justify-between border-b border-[#DDDDDD]"
          >
            <div className="flex items-center gap-2">
              <img
                src={`/CourseDetail/sidebar-${icon}.png`}
                alt={title}
                className="h-[40px] w-[40px] dark:hidden"
              />
              <img
                src={`/CourseDetail/sidebar-${icon}-dark.png`}
                alt={title}
                className="hidden h-[40px] w-[40px] dark:block"
              />
              <p className="text-[16px] font-bold text-form-text-caption">
                {title}
              </p>
            </div>

            <p className="text-[16px] text-text-h1">{value}</p>
          </div>
        ))}

        <div className="m-8 flex w-full items-center justify-between gap-3">
          <Button
            theme="light_default_primary"
            className="!mx-0 !mb-0 !mt-0 w-[136px] rounded-4xl p-[12px] text-base font-semibold hover:bg-primary-hover"
          >
            شروع یادگیری
          </Button>

          <div className="flex items-center gap-2">
            <p className="text-[22px] font-bold text-form-price sm:text-[24px]">
              {course.cost?.toLocaleString()}
            </p>
            <p className="text-[20px] font-semibold text-text-h1 sm:text-[24px]">
              تومان
            </p>
          </div>
        </div>
      </div>

      <div className="flex h-[85px] w-full items-center rounded-[20px] bg-form-background px-7 shadow-card">
        <img
          src="/profile.jpg"
          alt="تصویر مدرس"
          className="h-[64px] w-[64px] rounded-full object-cover"
        />
        <div className="mr-[10px] flex flex-col gap-2">
          <p className="text-[20px] font-bold text-text-h1">
            {course.teacherName || "مدرس دوره"}
          </p>
          <p className="text-[16px] font-bold text-form-text-caption">
            @teacher
          </p>
        </div>
      </div>

      <div className="flex h-[85px] w-full flex-col justify-center gap-2 rounded-[20px] bg-form-background px-5 shadow-card">
        <p className="text-lg font-bold text-text-h1">
          رضایت کاربران از دوره
        </p>

        <div className="flex w-full items-center justify-between gap-2">
          <StarRating rating={course.courseRate || 0} />
          <p className="text-[16px] text-form-text-caption">
            {course.courseRate || 0} امتیاز
          </p>
        </div>
      </div>

      <div className="mb-10 hidden flex-col gap-5 max-[800px]:flex">
        <p className="text-[20px] font-bold text-text-h1 min-[641px]:text-[24px]">
          {course.title}
        </p>
        <p className="text-[16px] font-normal text-form-text-caption">
          {course.miniDescribe}
        </p>
      </div>
    </section>
  );
}
