import { useState, useEffect } from "react";
import HeroTeacher from "../../../../../public/images/teacher hero.png";

const MainSub = () => {
  const [showSkeleton, setShowSkeleton] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSkeleton(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="flex flex-row-reverse max-sm:flex-col max-sm:gap-8 gap-5 justify-center items-center">
      <div className="relative">
        <img
          className={`max-sm:w-87 max-sm:h-75 ${
            showSkeleton ? "invisible" : ""
          }`}
          src={HeroTeacher}
        />

        {showSkeleton && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-[80%] h-[80%] bg-[#E4E4E4] animate-pulse rounded-3xl" />
          </div>
        )}
      </div>

      <div className="flex justify-center gap-4 items-center flex-col">
        <div>
          <div className="relative">
            <p
              className={`text-[32px] max-sm:text-[24px] font-bold text-text-form ${
                showSkeleton ? "invisible" : ""
              }`}
            >
              مدرسان و رهبران ما
            </p>

            {showSkeleton && (
              <div className="absolute inset-0 bg-[#E4E4E4] animate-pulse rounded-lg" />
            )}
          </div>

          <div>
            <svg
              width="178"
              height="28"
              viewBox="0 0 178 28"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="max-sm:hidden text-primary-default "
            >
              <path
                d="M177.176 9.29354C180.791 -5.82749 47.2656 -1.17185 1.72956 16.4031C-0.71557 16.9804 -0.0777136 19.3983 2.50916 18.8209C65.5509 6.94802 110.024 5.54057 150.847 6.94802C210.31 9.29354 77.4222 16.1866 69.449 22.8991C67.9915 24.1261 67.181 27.7349 72.3902 27.2297C123.065 18.9655 174.631 19.9398 177.176 9.29354Z"
                fill="#0CBDE2"
                strokeWidth="0.39057"
                stroke="currentColor"
              />
            </svg>
          </div>
        </div>

        <div className="relative">
          <p
            className={`max-sm:w-[288px] max-sm:h-36 text-[16px] text-text-neutral w-141 h-24 dark:text-white ${
              showSkeleton ? "invisible" : ""
            }`}
          >
            کلاس های مسترلایف توسط رهبران صنعت آموزش داده می شود که هیجان زده
            هستند ابزارها، تکنیک ها و سفرهای حرفه ای خود را با شما به اشتراک
            بگذارند.
          </p>

          {showSkeleton && (
            <div className="absolute inset-0 flex flex-col gap-3 animate-pulse">
              <div className="w-full h-4 bg-[#E4E4E4] rounded-lg" />
              <div className="w-[90%] h-4 bg-[#E4E4E4] rounded-lg" />
              <div className="w-[75%] h-4 bg-[#E4E4E4] rounded-lg" />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MainSub;
