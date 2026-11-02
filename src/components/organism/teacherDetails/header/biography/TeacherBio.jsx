
const TeacherBio = ({ showSkeleton }) => {
  return (
    <div className="flex flex-col gap-4">
      {showSkeleton ? (
        <span className="h-8 w-36 rounded-md bg-[#E4E4E4] animate-pulse" />
      ) : (
        <h1 className="text-[32px] font-bold text-text-header">
          بیوگرافی
        </h1>
      )}

      <div className="text-[16px] flex flex-col gap-7 max-sm:w-89.5 font-bold text-text-neutral dark:text-white w-220.5">
        {showSkeleton ? (
          <>
            <div className="flex flex-col gap-3 animate-pulse">
              <span className="h-4 w-full rounded-md bg-[#E4E4E4]" />
              <span className="h-4 w-[90%] rounded-md bg-[#E4E4E4]" />
              <span className="h-4 w-[75%] rounded-md bg-[#E4E4E4]" />
            </div>

            <div className="flex flex-col gap-3 animate-pulse">
              <span className="h-4 w-full rounded-md bg-[#E4E4E4]" />
              <span className="h-4 w-full rounded-md bg-[#E4E4E4]" />
              <span className="h-4 w-[95%] rounded-md bg-[#E4E4E4]" />
              <span className="h-4 w-full rounded-md bg-[#E4E4E4]" />
              <span className="h-4 w-[85%] rounded-md bg-[#E4E4E4]" />
              <span className="h-4 w-[70%] rounded-md bg-[#E4E4E4]" />
            </div>
          </>
        ) : (
          <>
            <p>
              من توسعه دهنده فرانت و دولور قالب برای راستچین هستم. من اشتیاق جدی به
              جلوه‌های رابط کاربری، انیمیشن‌ها و ایجاد تجربه‌های کاربری بصری و پویا
              دارم.
            </p>

            <p>
              من توسعه دهنده فرانت و دولور قالب برای راستچین هستم. من اشتیاق جدی به
              جلوه‌های رابط کاربری، انیمیشن‌ها و ایجاد تجربه‌های کاربری بصری و پویا
              دارم.من توسعه دهنده فرانت و دولور قالب برای راستچین هستم. من اشتیاق
              جدی به جلوه‌های رابط کاربری، انیمیشن‌ها و ایجاد تجربه‌های کاربری بصری
              و پویا دارم.من توسعه دهنده فرانت و دولور قالب برای راستچین هستم. من
              اشتیاق جدی به جلوه‌های رابط کاربری، انیمیشن‌ها و ایجاد تجربه‌های
              کاربری بصری و پویا دارم.
            </p>
          </>
        )}
      </div>
    </div>
  );
};

export default TeacherBio;
