import { useEffect, useState } from "react";
import Button from "../../../atom/button/Button";
import LearningCommunitySkeleton from "./LearningCommunitySkeleton";

const features = [
  {
    title: "رهبر مؤثر آینده باش",
    description:
      "کامیونیتی برنامه‌نویسی ما طوری طراحی شده تا بتوانی در هر سطحی که هستی، مهارت‌هایت را تقویت کنی و با افراد متخصص ارتباط برقرار کنی.",
    lightIcon: "/description-icon.png",
    darkIcon: "/description-dark-icon.png",
  },
  {
    title: "مسیر پیشرفت شفاف و قابل اندازه‌گیری",
    description:
      "در هر مرحله می‌توانی رشد خود را ببینی، بازخوردهای لازم را دریافت کنی و برای رسیدن به اهداف حرفه‌ای خود برنامه‌ریزی کنی.",
    lightIcon: "/description-icon2.png",
    darkIcon: "/description-dark-icon2.png",
  },
];

export default function LearningCommunitySection() {
  const [showSkeleton, setShowSkeleton] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSkeleton(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  if (showSkeleton) {
    return <LearningCommunitySkeleton />;
  }

  return (
    <section dir="ltr" className="w-full px-[5%] py-16 lg:py-24">
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-[30px] lg:grid-cols-2">
        {/* متن و ویژگی‌ها */}
        <div dir="rtl" className="order-2 flex flex-col items-start lg:order-1">
          <h2 className="mb-5 text-2xl font-bold leading-relaxed text-footer-text md:text-3xl">
            چرا به یک جامعه‌ی یادگیرندگان
            <br className="hidden md:block" />
            مادام‌العمر نیاز داریم؟
          </h2>

          <p className="mb-7 text-sm leading-7 text-form-text-caption">
            زیرا یادگیری فقط به کلاس درس محدود نمی‌شود؛
            برای تقویت مهارت‌ها، رشد حرفه‌ای و ساختن
            ارتباطات ارزشمند، به جامعه‌ای پویا نیاز داریم.
          </p>

          <div className="flex flex-col gap-6">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="flex items-start gap-3"
              >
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
                    {feature.title}
                  </h3>

                  <p className="text-xs font-[400] leading-6 text-form-text-caption">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-5 flex w-full justify-center">
            <Button
              theme="light_default_primary"
              className="!mx-10 !mb-0 rounded-4xl px-4 py-2 text-md text-base font-semibold hover:bg-primary-hover"
            >
              درباره سفر ما بیشتر بدانید
            </Button>
          </div>
        </div>

        {/* تصویر و سابقه آموزش */}
        <div className="group relative mx-auto order-1 w-full max-w-[420px] lg:order-2 lg:mr-auto">
          <img
            src="/description.svg"
            alt="جامعه یادگیرندگان و برنامه‌نویسان"
            className="h-[500px] w-full rounded-[28px] transition-all duration-500 ease-in-out group-hover:h-[520px]"
          />

          <div className="absolute -bottom-[10px] left-[30px] flex h-[145px] w-[145px] min-w-[130px] flex-col items-center justify-center rounded-[26px] bg-[#5ACDE0] text-center text-white max-[500px]:left-0">
            <span className="mb-2 text-3xl font-bold">+20</span>

            <p className="text-sm font-bold leading-6">
              سال سابقه آموزش
              <br />
              در برنامه‌نویسی
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
