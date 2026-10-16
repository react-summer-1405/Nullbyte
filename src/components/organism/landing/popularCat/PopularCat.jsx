
import CategoryButton from "../../../molecule/popularButton/PopularButton";
import SectionHeader from "../SectionHeader";

export default function PopularCategories() {
  return (
    <section
      dir="rtl"
      className="overflow-hidden bg-white py-12 text-[#222] dark:bg-[#1e1e1e] dark:text-white"
    >
      {/* عنوان سکشن */}
      <div className="mx-auto mb-20 w-full max-w-141  px-6">
                <SectionHeader
                  title="اساتید برتر "
                  description="محبوب ترین دوره های آموزشی نویسندگان متخصص ما را بررسی کنید."
                  img={true}
                ></SectionHeader>
              </div>

      {/* ردیف اول */}
      <div className="relative  w-[110%] -rotate-3 ">
        <div className="flex w-max gap-2 py-1">
          <CategoryButton title="برنامه نویسی" icon="../../../../../public/api.png" />
          <CategoryButton title="طراحی سایت" icon="../../../../../public/api.png" />
          <CategoryButton title="طراحی رابط کاربری" icon="../../../../../public/api.png" />
          <CategoryButton title="برنامه نویسی" icon="../../../../../public/api.png" />
          <CategoryButton title="طراحی سایت" icon="../../../../../public/api.png" />
          <CategoryButton title="طراحی رابط کاربری" icon="../../../../../public/api.png" />
          <CategoryButton title="برنامه نویسی" icon="../../../../../public/api.png" />
          <CategoryButton title="طراحی سایت" icon="../../../../../public/api.png" />
          <CategoryButton title="طراحی رابط کاربری" icon="../../../../../public/api.png" />
        </div>
      </div>

      {/* ردیف دوم */}
      <div className="relative -right-[8%] mt-3 w-[110%] rotate-[-3deg]">
        <div className="flex w-max gap-2 py-1">
          <CategoryButton title="طراحی سایت" icon="../../../../../public/api.png" />
          <CategoryButton title="برنامه نویسی" icon="../../../../../public/api.png" />
          <CategoryButton title="طراحی رابط کاربری" icon="../../../../../public/api.png" />
          <CategoryButton title="طراحی سایت" icon="../../../../../public/api.png" />
          <CategoryButton title="برنامه نویسی" icon="../../../../../public/api.png" />
          <CategoryButton title="طراحی رابط کاربری" icon="../../../../../public/api.png" />
          <CategoryButton title="طراحی سایت" icon="../../../../../public/api.png" />
          <CategoryButton title="برنامه نویسی" icon="../../../../../public/api.png" />
          <CategoryButton title="طراحی رابط کاربری" icon="../../../../../public/api.png" />
        </div>
      </div>
    </section>
  );
}
