
export default function SectionHeader({ title, description,img=true }) {
  return (
    <header className="flex w-full flex-col items-center text-center">
      <div className="flex flex-col items-center relative">
        <h2 className="text-2xl font-bold text-landing-title-text-heading leading-14 relative z-10 sm:text-3xl lg:text-4xl">
          {title}
        </h2>

        {img && (
          <>
            <img
              src="/images/line-light.svg"
              alt=""
              className="absolute -bottom-2 -right-1 block h-6.75 w-44.25 dark:hidden  lg:right-0 "
            />

            <img
              src="/images/line-dark.svg"
              alt=""
              className="absolute -bottom-3 -right-15 hidden h-6.75 w-44.25 dark:block  lg:right-0 "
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