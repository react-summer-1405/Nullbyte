
import { useTranslation } from "react-i18next";
import Button from "../../../atom/button/Button";
import { useNavigate } from "react-router-dom";

const features = [
  {
    titleKey: "features.leader.title",
    descriptionKey: "features.leader.description",
    lightIcon: "/description-icon.png",
    darkIcon: "/description-dark-icon.png",
  },
  {
    titleKey: "features.progress.title",
    descriptionKey: "features.progress.description",
    lightIcon: "/description-icon2.png",
    darkIcon: "/description-dark-icon2.png",
  },
];

export default function LearningCommunitySection() {
  const { t } = useTranslation("learningCommunity");
  const navigate = useNavigate();


  return (
    <section className="w-full px-[5%] py-16 lg:py-24">
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-[30px] lg:grid-cols-2">
        <div className="group relative mx-auto w-full max-w-[420px] lg:mr-auto">
          <img
            src="/description.svg"
            alt={t("imageAlt")}
            className="h-[500px] w-full rounded-[28px] transition-all duration-500 ease-in-out group-hover:h-[520px]"
          />

          <div className="absolute -bottom-[10px] left-[30px] flex h-[145px] w-[145px] min-w-[130px] flex-col items-center justify-center rounded-[26px] bg-[#5ACDE0] text-center text-white max-[500px]:left-0">
            <span className="mb-2 text-3xl font-bold">+20</span>

            <p className="text-sm font-bold leading-6 whitespace-pre-line">
              {t("experience")}
            </p>
          </div>
        </div>

        <div className="order-2 flex flex-col items-start lg:order-1">
          <h2 className="mb-5 text-2xl font-bold leading-relaxed text-footer-text md:text-3xl">
            {t("heading")}
          </h2>

          <p className="mb-7 text-sm leading-7 text-form-text-caption">
            {t("description")}
          </p>

          <div className="flex flex-col gap-6">
            {features.map((feature) => (
              <div key={feature.titleKey} className="flex items-start gap-3">
                <div className="flex size-7 shrink-0 items-center justify-center rounded-full">
                  <img
                    src={feature.lightIcon}
                    alt=""
                    className="block size-5 object-contain dark:hidden"
                  />

                  <img
                    src={feature.darkIcon}
                    alt=""
                    className="hidden size-5 object-contain dark:block"
                  />
                </div>

                <div>
                  <h3 className="mb-2 text-sm font-bold text-footer-text">
                    {t(feature.titleKey)}
                  </h3>

                  <p className="text-xs font-[400] leading-6 text-form-text-caption">
                    {t(feature.descriptionKey)}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-5 flex w-full justify-center">
  <Button
    theme="light_default_primary"
    onClick={() => {
      navigate("/contractus");
      window.scrollTo({ top: 0, behavior: "instant" });
    }}
    className="!mx-10 !mb-0 rounded-4xl px-4 py-2 text-md text-base font-semibold hover:bg-primary-hover"
  >
    {t("button")}
  </Button>
</div>
        </div>
      </div>
    </section>
  );
}
