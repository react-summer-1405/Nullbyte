import { useState, useEffect } from "react";
import ContentImage from "../../../../../public/images/ContentImage.png";

const MainSub = () => {
  const [showSkeleton, setShowSkeleton] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSkeleton(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="w-[93%] relative justify-center gap-15 flex items-center">
      <div className="flex w-[clamp(600px,90vw,567px)] flex-col justify-center items-center gap-4">
        <h1 className="text-[clamp(10px,3vw,32px)] text-text-form font-bold z-1000 text-center">
          آموزش برنامه‌نویسی با بهترین‌ها
        </h1>

        <svg
          viewBox="0 0 178 28"
          fill="currentColor"
          xmlns="http://www.w3.org/2000/svg"
          className="text-primary-default absolute w-[clamp(70px,20vw,178px)] h-7 right-[15%] z-500 top-55 max-sm:top-10 max-xl:top-33"
        >
          <path
            d="M177.176 9.29354C180.791 -5.82749 47.2656 -1.17185 1.72956 16.4031C-0.71557 16.9804 -0.0777136 19.3983 2.50916 18.8209C65.5509 6.94802 110.024 5.54057 150.847 6.94802C210.31 9.29354 77.4222 16.1866 69.449 22.8991C67.9915 24.1261 67.181 27.7349 72.3902 27.2297C123.065 18.9655 174.631 19.9398 177.176 9.29354Z"
            fill="currentColor"
            strokeWidth="0.39057"
            stroke="currentColor"
          />
        </svg>

        <p className="dark:text-white w-[clamp(150px,50vw,564px)] font-medium text-[clamp(8px,2vw,16px)] text-text-neutral text-center">
          آموزش برنامه نویسی یکی از دوره‌های محبوب در حوزه فناوری اطلاعات است.
          برنامه نویسی مهارتی است که به افراد امکان می‌دهد تا نرم‌افزارهای
          کامپیوتری را ایجاد و توسعه دهند.
        </p>
      </div>

      <div
        className={`${
          showSkeleton
            ? "bg-[#E4E4E4] animate-pulse rounded-3xl"
            : ""
        }`}
      >
        <img
          className={`w-full my-6 ${
            showSkeleton ? "invisible" : ""
          }`}
          src={ContentImage}
        />
      </div>
    </div>
  );
};

export default MainSub;