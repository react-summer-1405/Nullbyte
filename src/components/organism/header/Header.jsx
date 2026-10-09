import { useState } from "react";
import { Link } from "react-router-dom";
import Button from "../../atom/Button/Button.jsx";

const Header = () => {

  const [isDark, setIsDark] = useState(() =>
    document.documentElement.classList.contains("dark")
  );

  const toggleTheme = () => {
    document.documentElement.classList.toggle("dark");
    setIsDark(document.documentElement.classList.contains("dark"));
  };

  const navItems = [
    { label: "خانه", to: "/" },
    { label: "دوره‌ها", to: "/" },
    { label: " اساتید", to: "/" },
    { label: " اخبار و مقالات ", to: "/" },
    { label: "  ارتباط با ما  ", to: "/" },

  ];

  return (
    <div className="@container px-[3vw] pt-[2vw]">
    <header
      dir="rtl"
      style={{ backgroundColor: "var(--header-background)" }}
      className="flex relative z-50 w-full h-[80px] border-b border-black/10  sm:px-4 lg:px-8 rounded-2xl justify-between shadow-card"
    >
      <div className="mx-auto flex w-full max-w-350 items-center justify-between gap-4  ">
        {/* Logo */}
            <img
                src="/headerLogo.png"
                alt="تغییر تم"
                className="hidden h-[40px] w-[200px] sm:block m-5"
            /> 
            <img
                src="/Logo.png"
                alt="تغییر تم"
                className="block h-[40px] w-[42px] sm:hidden m-5"
            /> 
        {/* Desktop navigation */}
        <nav className="hidden items-center gap-4  @[800px]:flex xl:gap-10  w-[300px]  justify-evenly  ">
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className=" text-[clamp(12px,1.2vw,18px)] font-bold text-header-text leading-normal whitespace-nowrap "
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Desktop actions */}
        <div className="flex shrink-0 items-center  ">
          
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? "فعال کردن تم روشن" : "فعال کردن تم تاریک"}
            className=" hidden @[800px]:flex h-8 w-8 items-center justify-center rounded-full    transition-colors hover:opacity-70"
          >
            {isDark ? 
            <img
                src="/dark-icon.svg"
                alt="تغییر تم"
                className="w-full h-full"
                /> :
            <img
                src="/light-icon.svg"
                alt="تغییر تم"
                className="w-full h-full"
            />
            }
          </button>
            <Link to="/">
                <Button
                    theme="light_default_primary"
                    className="whitespace-nowrap px-10 py-3 text-sm font-bold hover:bg-primary-hover"
                >
                    ورود یا ثبت‌ نام 
                </Button>
            </Link>
          <button
            type="button"
            aria-label="منو"
            className="flex h-8 w-8 shrink-0 items-center justify-center @[800px]:hidden m-5"
            >
            <img
                src={isDark ? "/menu-dark-icon.svg" : "/menu-light-icon.svg"}
                alt=""
                className="h-full w-full"
            />
          </button>
        </div>
      </div>
    </header>
    </div>
  );
};

export default Header;
