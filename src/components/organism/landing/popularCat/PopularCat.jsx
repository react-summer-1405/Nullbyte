
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";

import CategoryButton from "../../../molecule/popularButton/PopularButton";
import SectionHeader from "../SectionHeader";
import useTechnologies from "../../../../core/hooks/useTechnologies";
import PopularCategoriesSkeleton from "./PopularCategoriesSkeleton";

export default function PopularCategories() {
  const { t } = useTranslation("popularCategories");

  const { data, isPending, isError, error } = useTechnologies();

  const technologies = Array.isArray(data) ? data : [];
  const [showSkeleton, setShowSkeleton] = useState(true);

  useEffect(() => {
    if (isPending || isError) return;

    const timer = setTimeout(() => {
      setShowSkeleton(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, [isPending, isError]);

  if (showSkeleton || isPending || isError) {
    if (isError) {
      console.error("خطا در دریافت تکنولوژی‌ها:", error);
    }

    return <PopularCategoriesSkeleton />;
  }

  return (
    <section
      dir="rtl"
      className="overflow-hidden py-15 text-[#222] dark:text-white h-[500px]"
    >
      <div className="mx-auto mb-20 w-full max-w-141 px-0">
        <SectionHeader
          title={t("title")}
          description={t("description")}
          img={true}
        />
      </div>

      <div className="relative flex w-[110%] -rotate-5 gap-[10px]">
        {[0, 1].map((row) => (
          <div key={row} className="slide-right flex w-max gap-2 py-1">
            {technologies.map((technology) => (
              <CategoryButton
                key={technology.id}
                title={technology.techName}
                icon={technology.iconAddress}
                technologyId={technology.id}
              />
            ))}
          </div>
        ))}
      </div>

      <div className="relative  mt-3 flex w-[110%] rotate-[-5deg] gap-[10px]">
        {[0, 1].map((row) => (
          <div key={row} className="slide-left flex w-max gap-2 py-1">
            {technologies.map((technology) => (
              <CategoryButton
                key={technology.id}
                title={technology.techName}
                icon={technology.iconAddress}
                technologyId={technology.id}
              />
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
