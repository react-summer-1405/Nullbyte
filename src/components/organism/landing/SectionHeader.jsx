import { useEffect, useState } from "react";
import { twMerge } from "tailwind-merge";
import SectionHeaderSkeleton from "../landing/SectionHeaderSkeleton";

export default function SectionHeader({
  title,
  description,
  img = true,
  lightImgClassName = "",
  darkImgClassName = "",
}) {
  const [showSkeleton, setShowSkeleton] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSkeleton(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  if (showSkeleton) {
    return <SectionHeaderSkeleton />;
  }

  return (
    <header className="flex w-full flex-col items-center text-center">
      <div className="relative flex flex-col items-center">
        <h2 className="relative z-10 text-2xl font-bold leading-14 text-landing-title-text-heading sm:text-3xl lg:text-4xl">
          {title}
        </h2>

        {img && (
          <>
            <img
              src="/images/line-light.svg"
              alt=""
              className={twMerge(
                "absolute -bottom-2 -right-1 hidden h-6.75 w-44.25 lg:right-0 lg:block dark:hidden",
                lightImgClassName
              )}
            />

            <img
              src="/images/line-dark.svg"
              alt=""
              className={twMerge(
                "absolute -bottom-2 -right-1 hidden h-6.75 w-44.25 dark:hidden lg:right-0 lg:dark:block",
                darkImgClassName
              )}
            />
          </>
        )}
      </div>

      {description && (
        <p className="mt-5 min-w-[250px] text-sm font-normal leading-7 text-SectionHeader-caption sm:text-base">
          {description}
        </p>
      )}
    </header>
  );
}
