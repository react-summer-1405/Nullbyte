import useTeachers from "../../../../core/hooks/useTeachers";
import Button from "../../../atom/button/Button";
import TeacherCard from "../../../molecule/teacherCard/TeacherCard";
import TeacherCardSkeleton from "../../../molecule/teacherCard/TeachersCardSkeleton";
import SectionHeader from "../SectionHeader";
import { Link } from "react-router-dom";

export default function TeachersSection() {
  const { data, isPending, isError, error } = useTeachers();

  const teachers = Array.isArray(data) ? data : [];

  if (isError) {
    console.error("خطا در دریافت اساتید:", error);

    return (
      <section className="w-full bg-background-default px-5 pt-20 lg:px-16">
        <p className="text-center">
          دریافت اطلاعات اساتید با خطا مواجه شد.
        </p>
      </section>
    );
  }

  return (
    <section className="h-full w-full bg-background-default px-5 pt-20 sm:pt-22 lg:px-16 lg:pt-24">
      <div className="mx-auto mt-5 flex w-full max-w-328 flex-col items-center bg-background-default">
        <div className="mx-auto w-full max-w-141 px-6">
          <SectionHeader
            title="اساتید برتر"
            description="کلاس های مسترلایف توسط رهبران صنعت آموزش داده می شود که هیجان زده هستند ابزارها، تکنیک ها و سفرهای حرفه ای خود را با شما به اشتراک بگذارند."
            img={false}
          />
        </div>

        <div className="mt-12 flex h-full w-full flex-wrap justify-center gap-6">
          {isPending
            ? Array.from({ length: 4 }).map((_, index) => (
                <TeacherCardSkeleton key={index} />
              ))
            : teachers.map((teacher) => (
                <TeacherCard
                  key={teacher.teacherId}
                  teacherId={teacher.teacherId}
                  fullName={teacher.fullName}
                  courseCounts={teacher.courseCounts}
                  pictureAddress={teacher.pictureAddress}
                />
              ))}
        </div>

        <Link to="/teacherslist">
          <Button
            theme="light_default_primary"
            className="!mx-0 !mb-0 mt-16 rounded-4xl px-4 py-4 text-base font-semibold hover:bg-primary-hover lg:mt-10"
          >
            دوست داری بیشتر ببینی
          </Button>
        </Link>
      </div>
    </section>
  );
}