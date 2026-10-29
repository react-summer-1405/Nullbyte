import { useEffect, useState } from "react";
import SectionHeader from "../SectionHeader";
import YourRoadmapSkeleton from "./YourRoadmapSkeleton";

export default function YourRoadmap() {
  const [showSkeleton, setShowSkeleton] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSkeleton(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  if (showSkeleton) {
    return <YourRoadmapSkeleton />;
  }

  return (
    <section className="pt-5 pb-10 sm:pt-3 lg:pt-5">
      <div className="mx-auto mt-10 flex w-full max-w-328 flex-col items-center justify-center">
        <div className="mx-auto w-full max-w-141 px-6">
          <SectionHeader
            title="نقشه راه شما"
            description="ما اینجا هستیم تا به شما کمک کنیم راه خود را پیدا کنید"
            img={true}
          />
        </div>

        <div
          className="mt-12 hidden h-[300px] w-[90%] justify-items-center bg-[url('/YourRoadmap2.png')] bg-contain bg-no-repeat min-[700px]:flex"
        />

        <div
          className="ml-[20px] mt-12 flex h-[850px] w-[240px] justify-items-center bg-[url('/YourRoadmap2.svg')] bg-contain bg-no-repeat min-[700px]:hidden"
        />

        <div className="hidden w-full items-center justify-center md:gap-[2%] lg:gap-[7%] min-[900px]:flex">
          <div className="flex w-[170px] flex-col items-center justify-center gap-[15px]">
            <div className="flex">
              <p className="text-sm font-bold text-[#0FF29C] sm:text-base md:text-2xl lg:text-3xl">A</p>
              <p className="text-sm font-bold text-[#21DCFF] sm:text-base md:text-2xl lg:text-3xl">M</p>
              <p className="text-sm font-bold text-[#BD6AFF] sm:text-base md:text-2xl lg:text-3xl">G</p>
              <p className="text-sm font-bold text-[#FF8776] sm:text-base md:text-2xl lg:text-3xl">I</p>
              <p className="text-sm font-bold text-[#FF5D26] sm:text-base md:text-2xl lg:text-3xl">F</p>
            </div>
            <p className="text-center text-[12px] text-[#909090]">
              برای شروع باید از زبان های مارکاپ استفاده کرد و بعد وارده استایل دهی شد
            </p>
          </div>

          <div className="flex w-[170px] flex-col items-center justify-center gap-[15px]">
            <div className="flex">
              <p className="text-sm font-bold text-[#70F3F6] sm:text-base md:text-2xl lg:text-3xl">REACT JS</p>
            </div>
            <p className="text-center text-[12px] text-[#909090]">
              برای شروع باید از زبان های مارکاپ استفاده کرد و بعد وارده استایل دهی شد
            </p>
          </div>

          <div className="flex w-[170px] flex-col items-center justify-center gap-[15px]">
            <div className="flex">
              <p className="text-sm font-bold text-[#51534F] sm:text-base md:text-2xl lg:text-3xl">SCRIPT</p>
              <p className="text-sm font-bold text-[#FFFF00] sm:text-base md:text-2xl lg:text-3xl">JAVA</p>
            </div>
            <p className="w-full text-center text-[12px] text-[#909090]">
              برای شروع باید از زبان های مارکاپ استفاده کرد و بعد وارده استایل دهی شد
            </p>
          </div>

          <div className="flex w-[170px] flex-col items-center justify-center gap-[15px]">
            <div className="flex">
              <p className="text-sm font-bold text-[#2289DD] sm:text-base md:text-2xl lg:text-3xl">CSS</p>
              <p className="text-sm font-bold text-[#101010] sm:text-base md:text-2xl lg:text-3xl">&</p>
              <p className="text-sm font-bold text-[#FF733A] sm:text-base md:text-2xl lg:text-3xl">HTML</p>
            </div>
            <p className="w-full text-center text-[12px] text-[#909090]">
              برای شروع باید از زبان های مارکاپ استفاده کرد و بعد وارده استایل دهی شد
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}