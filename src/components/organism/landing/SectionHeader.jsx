import { twMerge } from "tailwind-merge";
export default function SectionHeader({
  title,
  description,
  img = true,
  lightImgClassName = "",
  darkImgClassName = "",
}) {
  return (
    <header className="flex w-full flex-col items-center text-center">
      <div className="flex flex-col items-center relative ">
        <h2 className="text-2xl font-bold text-landing-title-text-heading leading-14 relative z-10 sm:text-3xl lg:text-4xl">
          {title}
        </h2>

        {img && (
          <>
            <img
              src="/images/line-light.svg"
              alt=""
              className={twMerge(
                "absolute -bottom-2 -right-1 h-6.75 w-44.25 hidden lg:block dark:hidden lg:right-0",
                lightImgClassName,
              )}
            />

            <img
              src="/images/line-dark.svg"
              alt=""
              className={twMerge(
                "absolute -bottom-2 -right-1 h-6.75 w-44.25 hidden dark:hidden lg:dark:block lg:right-0",
                darkImgClassName,
              )}
            />
          </>
        )}
      </div>

      {description && (
        <p className="mt-5  min-w-[250px] text-SectionHeader-caption font-normal leading-7 text-sm sm:text-base">
          {description}
        </p>
      )}
    </header>
  );
}
