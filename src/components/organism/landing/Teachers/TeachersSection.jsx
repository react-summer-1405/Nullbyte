import Button from "../../../atom/button/Button";
import TeacherCard from "../../../molecule/teacherCard/TeacherCard";
import SectionHeader from "../SectionHeader";

export default function TeachersSection() {
  return (
    <section className="w-full h-full bg-background-default px-16 pt-20 sm:pt-22 lg:pt-24">
      <div className="mx-auto mt-24 flex w-full max-w-328 flex-col items-center bg-background-default ">
        <div className="mx-auto w-full max-w-141  px-6">
          <SectionHeader
            title="اساتید برتر "
            description="کلاس های مسترلایف توسط رهبران صنعت آموزش داده می شود که  هیجان زده هستند ابزارها، تکنیک ها و سفرهای حرفه ای خود را با شما به  اشتراک بگذارند."
            img={false}
          ></SectionHeader>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
          <TeacherCard />
          <TeacherCard />
          <TeacherCard />
          <TeacherCard />
        </div>

        <Button
          theme="light_default_primary"
          className="!mx-0 !mb-0 mt-16 text-base rounded-4xl hover:bg-primary-hover font-semibold lg:mt-10 px-4 py-4 text-md"
        >
          دوست داری ببیشتر ببینی
        </Button>
      </div>
    </section>
  );
}
