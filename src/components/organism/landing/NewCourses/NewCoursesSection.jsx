import CourseCard from "../../../molecule/courseCards/CourseCard";
import SectionHeader from "../SectionHeader";

export default function NewCoursesSection
() {
  return (
    <section className=" w-full h-full bg-background-default px-14.5 pt-20 sm:pt-22 lg:pt-24">
      <div className=" gap-4 flex flex-col items-center w-full h-full ">
        <div className="w-full max-w-141 h-[103px]  ">
          <SectionHeader
            title="جدیدترین دوره های آنلاین"
            description="محبوب ترین دوره های آموزشی نویسندگان متخصص ما را بررسی کنید."
          ></SectionHeader>
        </div>
        <div className="w-full max-w-271.5 h-75 "><CourseCard></CourseCard>  </div>
      </div>
    </section>
  );
}
