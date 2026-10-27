
import CategoryButton from "../../../molecule/popularButton/PopularButton";
import SectionHeader from "../SectionHeader";
import useTechnologies from "../../../../core/hooks/useTechnologies";

export default function PopularCategories() {
  const { data, isPending, isError, error } = useTechnologies();
  const technologies = Array.isArray(data) ? data : [];

  if (isPending) {
    return (
      <section
        dir="rtl"
        className="overflow-hidden py-15 text-[#222] dark:text-white"
      >
        <div className="mx-auto mb-20 w-full max-w-141 px-0">
          <SectionHeader
            title="محبوب ترین دسته بندی ها"
            description="محبوب ترین دوره های آموزشی نویسندگان متخصص ما را بررسی کنید."
            img={true}
          />
        </div>
        <p className="text-center">در حال دریافت دسته‌بندی‌ها...</p>
      </section>
    );
  }

  if (isError) {
    console.error("خطا در دریافت تکنولوژی‌ها:", error);

    return (
      <section dir="rtl" className="py-15 text-center dark:text-white">
        دریافت دسته‌بندی‌ها با خطا مواجه شد.
      </section>
    );
  }

  return (
    <section
      dir="rtl"
      className="overflow-hidden py-15 text-[#222] dark:text-white"
    >
      <div className="mx-auto mb-20 w-full max-w-141 px-0">
        <SectionHeader
          title="محبوب ترین دسته بندی ها"
          description="محبوب ترین دوره های آموزشی نویسندگان متخصص ما را بررسی کنید."
          img={true}
        />
      </div>

      <div className="flex relative w-[110%] gap-[10px] -rotate-5">
        {[0, 1].map((row) => (
          <div key={row} className="flex w-max gap-2 py-1 slide-right">
            {technologies.map((technology) => (
              <CategoryButton
                key={technology.id}
                title={technology.techName}
                icon={technology.iconAddress}
              />
            ))}
          </div>
        ))}
      </div>

      <div className="relative -right-[8%] mt-3 flex w-[110%] rotate-[-5deg] gap-[10px]">
        {[0, 1].map((row) => (
          <div key={row} className="flex w-max gap-2 py-1 slide-left">
            {technologies.map((technology) => (
              <CategoryButton
                key={technology.id}
                title={technology.techName}
                icon={technology.iconAddress}
              />
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
