import { useState, useRef } from "react";
import useProfile from "../../../../core/hooks/useProfile";

const PanelHeader = ({ userName, userLastName,phoneNumber }) => {
  const themeButtonRef = useRef(null);

  const [isDark, setIsDark] = useState(() =>
    document.documentElement.classList.contains("dark"),
  );
  const { data: profileData } = useProfile();
  
  const toggleTheme = () => {
    const root = document.documentElement;

    const changeTheme = () => {
      root.classList.toggle("dark");
      setIsDark(root.classList.contains("dark"));
    };

    if (!document.startViewTransition) {
      changeTheme();
      return;
    }

    const button = themeButtonRef.current;
    if (!button) {
      changeTheme();
      return;
    }

    const rect = button.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;

    root.style.setProperty("--theme-x", `${x}px`);
    root.style.setProperty("--theme-y", `${y}px`);

    document.startViewTransition(() => {
      changeTheme();
    });
  };
  return (
    <div className=" w-full flex justify-between items-center p-3 bg-header-background drop-shadow-2xl rounded-2xl h-20  ">
      <div className="flex justify-center items-center gap-3">
            <a
              href="/"
              aria-label="آکادمی کدنویسی بحر"
              className="max-[500px]:block hidden"
            >
            <img
                src="/public/Logo.png"
                alt="آکادمی کدنویسی بحر"
                className="w-[45px] h-[44px]"
            />    
        
        
            
            </a>
        <img
            src={profileData?.currentPictureAddress ||"/images/Profile(1).png"}
            alt="پروفایل کاربر"
            className="h-14 w-14 rounded-full object-cover max-[800px]:h-11 max-[800px]:w-11 "
         />
        <div className="flex flex-col ">
          <h2 className="font-bold text-text-form text-[20px] max-[550px]:text-[18px]">{userName} {userLastName}</h2>
          <p className="font-bold text-[16px] text-text-describe max-[550px]:text-[14px] max-[550px]:hidden">
            {phoneNumber}
          </p>
        </div>
      </div>
      <button
        ref={themeButtonRef}
        type="button"
        onClick={toggleTheme}
        aria-label={isDark ? "فعال کردن تم روشن" : "فعال کردن تم تاریک"}
        className="@[900px]:flex h-8 w-8 items-center justify-center rounded-full transition-colors hover:opacity-70"
      >
        {isDark ? (
          <img src="/dark-icon.svg" alt="تغییر تم" className="w-full h-full" />
        ) : (
          <img src="/light-icon.svg" alt="تغییر تم" className="w-full h-full" />
        )}
      </button>
    </div>
  );
};

export default PanelHeader;
