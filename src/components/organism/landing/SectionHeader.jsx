
export default function SectionHeader({ title, description,img=true }) {
  return (
    <header className="flex flex-col items-center text-center">
      <div className="flex flex-col items-center relative">
        <h2 className="text-2xl font-bold text-landing-title-text-heading leading-14 relative z-10 sm:text-3xl lg:text-4xl">
          {title}
        </h2>

        {img && <><img
          src="../../../../public/images/line-light.svg"
          className="w-44.25 h-6.75 absolute -bottom-4 lg:-bottom-2 -right-15 lg:right-0  block dark:hidden max-[378px]:hidden! "
        />
         <img
       src="../../../../public/images/line-light.svg"
          className="w-44.25 h-6.75 absolute -bottom-4 lg:-bottom-2 -right-15 lg:right-0  block dark:hidden max-[378px]:hidden! "
         /></>
        }

      </div>

      {description && (
        <p className="mt-5  text-SectionHeader-caption font-normal leading-7 text-sm sm:text-base">
          {description}
        </p>
      )}
    </header>
  );
}