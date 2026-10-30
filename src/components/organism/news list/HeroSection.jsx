import SectionHeader from "../landing/SectionHeader";
import { useState, useEffect } from "react";
export default function HeroSection() {
  const [showSkeleton, setShowSkeleton] = useState(true);

useEffect(() => {
  const timer = setTimeout(() => {
    setShowSkeleton(false);
  }, 2000);

  return () => clearTimeout(timer);
}, []);
  return (
    <section className="w-full bg-background-default px-4 py-11 sm:px-8 lg:px-23 lg:py-12 ">
      <div className="mx-auto w-full max-w-[1237px] grid items-center grid-cols-1  lg:grid-cols-2 gap-11 lg:gap-15.5">
        <div className="flex flex-col items-center text-center lg:items-end lg:text-right lg:col-start-1 lg:row-start-1">
          <SectionHeader
            title="اموزش برنامه نویسی با بهترین ها"
            description="آموزش برنامه نویسی یکی از دوره‌های محبوب در حوزه فناوری اطلاعات است. برنامه نویسی مهارتی است که به افراد امکان می‌دهد تا نرم‌افزارهای کامپیوتری را ایجاد و توسعه دهند. "
            lightImgClassName="max-[1235px]:hidden right-27 lg:right-28"
            darkImgClassName="max-[1235px]:hidden right-27 lg:right-28"
          />
        </div>

        <div className={`mx-auto w-full max-w-[611px] relative row-start-1 lg:col-start-2 lg:row-start-1 ${
    showSkeleton ? "bg-[#E4E4E4] animate-pulse rounded-3xl" : ""
  }`}>
          <img
            src="/images/NewsListHerosecImg.png"
           className={`block h-auto w-full ${
      showSkeleton ? "invisible" : ""
    }`}
          />

          <div
            className={`absolute bottom-1 left-0 w-[13%] aspect-square rounded-[24%] bg-[#56D0E7] flex items-center justify-center ${
    showSkeleton ? "invisible" : "" }`}>
            <img
              src="/command-line.svg"
              alt="Code icon"
              className="w-[45%] h-[45%] object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
