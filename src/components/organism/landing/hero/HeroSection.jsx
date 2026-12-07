
import { useTranslation } from "react-i18next";
import Button from "../../../atom/button/Button";
import HeroImage from "./HeroImage";
import HeroInfo from "./HeroInfo";
import { Link } from "react-router-dom";

const HeroSection = () => {
  const { t } = useTranslation("heroSection");

  return (
    <section className="w-full bg-background-default py-20 sm:py-22 lg:py-24">
      <div className="flex w-full flex-col items-center px-4 sm:px-4 lg:px-0">
        <div className="flex w-full flex-col items-center text-center">
          <h1 className="text-2xl font-bold leading-9 text-landing-title-text-heading [word-spacing:4px] sm:text-4xl sm:leading-13 sm:[word-spacing:10px] lg:text-5xl lg:leading-18">
            <span>{t("titlePrefix")}</span>

            <span className="inline-block w-fit rounded-[40px] bg-landing-hero-highlight px-2 py-2 text-white lg:px-2 mx-5">
              {t("highlightedTitle")}
            </span>

            <span>{t("titleSuffix")}</span>
          </h1>

          <h2 className="mt-2 text-2xl font-semibold leading-20 text-landing-title-text-heading sm:text-3xl sm:leading-22 lg:text-4xl lg:font-bold lg:leading-24">
            {t("subtitle")}
          </h2>

          <p className="mt-4 w-[99%] max-w-175 whitespace-pre-line text-landing-hero-text text-normal lg:text-lg">
            {t("description")}
          </p>

          <Link to="/courses">
            <Button
              theme="light_default_primary"
              className="mt-9 mb-5 h-auto w-auto rounded-4xl px-9 py-3 text-base font-semibold text-[20px] lg:mt-8"
            >
              {t("startButton")}
            </Button>
          </Link>
        </div>

        <div className="mx-auto mt-1 grid w-full max-w-[1400px] grid-cols-1 items-end justify-items-center gap-x-6 gap-y-8 px-4 sm:px-6 lg:px-8 min-[700px]:grid-cols-2 min-[900px]:grid-cols-3 min-[1024px]:grid-cols-5 min-[1353px]:gap-x-8">
          <HeroImage
            src="/images/HeroLeftImage.jpg"
            className="hidden h-[339px] w-[200px] min-[1024px]:block"
          />

          <HeroInfo className="order-first w-full max-w-[200px] bg-landing-hero-bg-info min-[700px]:order-none">
            <span dir="ltr" className="font-sans text-3xl font-bold">
              +1000
            </span>

            <p className="mt-5 text-lg font-extrabold leading-7 whitespace-pre-line">
              {t("activeStudents")}
            </p>
          </HeroInfo>

          <HeroImage
            src="/images/HeroCenterImage.png"
            className="hidden h-[175px] w-full max-w-[250px] min-[904px]:block"
          />

          <HeroInfo className="w-full max-w-[200px] bg-[#dedede]">
            <span dir="ltr" className="font-sans text-3xl font-bold">
              +20
            </span>

            <p className="mt-5 text-lg font-extrabold leading-7 whitespace-pre-line">
              {t("teachingExperience")}
            </p>
          </HeroInfo>

          <HeroImage
            src="/images/HeroRightImage.png"
            className="hidden h-[339px] w-[200px] min-[1024px]:block"
          />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
