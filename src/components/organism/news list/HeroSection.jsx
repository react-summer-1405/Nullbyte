import { useTranslation } from "react-i18next";
import SectionHeader from "../landing/SectionHeader";

export default function HeroSection() {
  const { t } = useTranslation("newsHero");

  return (
    <section className="w-full bg-background-default px-4 py-11 sm:px-8 lg:px-23 lg:py-12">
      <div className="mx-auto w-full max-w-[1237px] grid items-center grid-cols-1 lg:grid-cols-2 gap-11 lg:gap-15.5">
        <div className="flex flex-col items-center text-center lg:items-end lg:text-right lg:col-start-1 lg:row-start-1">
          <SectionHeader
            title={t("title")}
            description={t("description")}
            lightImgClassName="max-[1235px]:hidden right-27 lg:right-28"
            darkImgClassName="max-[1235px]:hidden right-27 lg:right-28"
          />
        </div>

        <div className="mx-auto w-full max-w-[611px] relative row-start-1 lg:col-start-2 lg:row-start-1">
          <img
            src="/images/NewsListHerosecImg.png"
            alt={t("imageAlt")}
            className="block h-auto w-full"
          />

          <div className="absolute bottom-1 left-0 w-[13%] aspect-square rounded-[24%] bg-[#56D0E7] flex items-center justify-center">
            <img
              src="/command-line.svg"
              alt={t("codeIconAlt")}
              className="w-[45%] h-[45%] object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
}