import useTeachers from "../../../../core/hooks/useTeachers";
import Button from "../../../atom/button/Button";
import TeacherCard from "../../../molecule/teacherCard/TeacherCard";
import SectionHeader from "../SectionHeader";

export default function TeachersSection() {
  const { data, isPending, isError, error } = useTeachers();

  const teachers = Array.isArray(data) ? data : [];

  if (isPending) {
    return (
      <section className="w-full h-full bg-background-default px-16 pt-20 sm:pt-22 lg:pt-24 ">
        <div className="mx-auto mt-5 flex w-full max-w-328 flex-col items-center">
          <SectionHeader
            title="اساتید برتر"
            description="کلاس های مسترلایف توسط رهبران صنعت آموزش داده می شود که هیجان زده هستند ابزارها، تکنیک ها و سفرهای حرفه ای خود را با شما به اشتراک بگذارند."
            img={false}
          />
          <p className="mt-8">در حال دریافت اطلاعات اساتید...</p>
        </div>
      </section>
    );
  }

  if (isError) {
    console.error("خطا در دریافت اساتید:", error);

    return (
      <section className="w-full bg-background-default px-16 pt-20">
        <p className="text-center">دریافت اطلاعات اساتید با خطا مواجه شد.</p>
      </section>
    );
  }

  return (
    <section className=" w-full h-full bg-background-default px-16 pt-20 sm:pt-22 lg:pt-24 ">
      <div className="mx-auto mt-5 flex w-full max-w-328 flex-col items-center bg-background-default">
        <div className="mx-auto w-full max-w-141 px-6">
          <SectionHeader
            title="اساتید برتر"
            description="کلاس های مسترلایف توسط رهبران صنعت آموزش داده می شود که هیجان زده هستند ابزارها، تکنیک ها و سفرهای حرفه ای خود را با شما به اشتراک بگذارند."
            img={false}
          />
        </div>

        <div className="flex justify-center w-full h-full mt-12 ">
          {teachers.map((teacher) => (
            <TeacherCard
              key={teacher.teacherId}
              fullName={teacher.fullName}
              courseCounts={teacher.courseCounts}
              pictureAddress={teacher.pictureAddress}
            />
          ))}
        </div>

        <Button
          theme="light_default_primary"
          className="!mx-0 !mb-0 mt-16 text-base rounded-4xl hover:bg-primary-hover font-semibold lg:mt-10 px-4 py-4 text-md"
        >
          دوست داری بیشتر ببینی
        </Button>
      </div>
    </section>
  );
}
