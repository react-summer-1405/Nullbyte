
import { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import Button from "../../atom/button/Button.jsx";

const Header = () => {
  const [isDark, setIsDark] = useState(() =>
    document.documentElement.classList.contains("dark"),
  );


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
  const [activeItem, setActiveItem] = useState(0);

  const navRef = useRef(null);
  const themeButtonRef = useRef(null);
  const itemRefs = useRef([]);

  const [indicator, setIndicator] = useState({
    left: 0,
    width: 0,
    visible: false,
  });

  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { label: "خانه", to: "/" },
    { label: "دوره‌ها", to: "/" },
    { label: " اساتید", to: "/" },
    { label: " اخبار و مقالات ", to: "/" },
    { label: "  ارتباط با ما  ", to: "/" },
  ];




  return (
    <div className="@container relative px-[3vw] pt-[2vw]">
      <header
        dir="rtl"
        style={{ backgroundColor: "var(--header-background)" }}
        className={" top-[2vw] left-[3vw] right-[3vw] z-50 flex h-[80px] w-auto justify-between rounded-2xl shadow-card sm:px-4 lg:px-8 "}
      >
        <div className="mx-auto flex w-full max-w-350 items-center justify-between">
          <img
            src="/headerLogo.png"
            alt=" لوگو ویندوز"
            className="hidden h-[40px] w-[200px] sm:block m-1"
          />

          <img
            src="/Logo.png"
            alt="لوگو موبایل"
            className="block h-[40px] w-[42px] sm:hidden m-5"
          />

          <nav
            ref={navRef}
            dir="rtl"
            onMouseLeave={() => {
              const active = itemRefs.current[activeItem];
              const nav = navRef.current;

              if (active && nav) {
                setIndicator({
                  left: nav.clientWidth - active.offsetLeft - active.offsetWidth,
                  width: active.offsetWidth,
                  visible: true,
                });
              }
            }}
            className="relative hidden w-[500px] items-center justify-center gap-6 @[900px]:flex"
          >
            {navItems.map((item, index) => (
              <Link
                key={item.label}
                ref={(el) => (itemRefs.current[index] = el)}
                to={item.to}
                onMouseEnter={(e) => {
                  const nav = navRef.current;
                  const el = e.currentTarget;

                  if (nav) {
                    setIndicator({
                      left: nav.clientWidth - el.offsetLeft - el.offsetWidth,
                      width: el.offsetWidth,
                      visible: true,
                    });
                  }
                }}
                onFocus={(e) => {
                  const nav = navRef.current;
                  const el = e.currentTarget;

                  if (nav) {
                    setIndicator({
                      left: nav.clientWidth - el.offsetLeft - el.offsetWidth,
                      width: el.offsetWidth,
                      visible: true,
                    });
                  }
                }}
                onClick={() => setActiveItem(index)}
                className="relative py-2 text-[14px] font-bold leading-normal text-header-text whitespace-nowrap"
              >
                {item.label}
              </Link>
            ))}

            <span
              className="pointer-events-none absolute bottom-0 h-[4px] rounded-full bg-[#0cbde2] transition-all duration-300 ease-in-out"
              style={{
                right: indicator.left,
                width: indicator.width,
                opacity: indicator.visible ? 1 : 0,
              }}
            />
          </nav>

          <div className="flex shrink-0 items-center justify-between px-[10px]">
            <button
              ref={themeButtonRef}
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? "فعال کردن تم روشن" : "فعال کردن تم تاریک"}
              className="hidden @[900px]:flex h-8 w-8 items-center justify-center rounded-full transition-colors hover:opacity-70"
            >
              {isDark ? (
                <img
                  src="/dark-icon.svg"
                  alt="تغییر تم"
                  className="w-full h-full"
                />
              ) : (
                <img
                  src="/light-icon.svg"
                  alt="تغییر تم"
                  className="w-full h-full"
                />
              )}
            </button>

            <Link to="/">
              <Button
                theme="light_default_primary"
                className="whitespace-nowrap px-10 py-3 text-sm font-bold hover:bg-primary-hover rounded-2xl"
              >
                ورود یا ثبت‌ نام
              </Button>
            </Link>

            <button
              onClick={() => setIsMenuOpen((prev) => !prev)}
              type="button"
              aria-label="منو"
              className="flex h-8 w-8 shrink-0 items-center justify-center @[900px]:hidden"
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

      {isMenuOpen && (
        <div
          onClick={() => setIsMenuOpen(false)}
          className="fixed inset-0 z-[99] @[900px]:hidden"
        />
      )}
      
      <div
          onTouchStart={(e) => {
            window.touchStartY = e.touches[0].clientY;
          }}

          onTouchEnd={(e) => {
            const touchEndY = e.changedTouches[0].clientY;

            if (touchEndY - window.touchStartY > 80) {
              setIsMenuOpen(false);
            }
          }}
          className={`absolute 
            fixed bottom-0 left-0 right-0 z-[100]
            flex flex-col gap-6 rounded-t-[28px]
            p-6 shadow-[0_-3px_15px_rgba(0,0,0,0.08)] bg-header-background 
            transition-all duration-700 ease-in-out @[900px]:hidden 
            ${
              isMenuOpen
                ? "translate-y-0 opacity-100"
                : "translate-y-70 opacity-0 pointer-events-none "
            }
          `}
          >        
        <div className="flex justify-center w-full h-[30px]"><div className="bg-rectangle-border w-[50px] h-[6px] rounded-[50px] "> </div> </div>
       <Link 
       onClick={() => setIsMenuOpen((prev) => !prev)}
       to="/">
            <div className="flex items-center justify-between" dir="rtl">
              <div className="font-[400] text-[20px] text-header-menu-text">
                خانه
              </div>
              <div className="font-[400] text-[16px] text-header-menu-text-secondary">
                صفحه اصلی
              </div>
            </div>
          </Link>

          <Link 
          onClick={() => setIsMenuOpen((prev) => !prev)}
          to="/">
            <div className="flex items-center justify-between" dir="rtl">
              <div className="font-[400] text-[20px] text-header-menu-text">
                دوره‌ها
              </div>
              <div className="font-[400] text-[16px] text-header-menu-text-secondary">
                دوره‌های ما
              </div>
            </div>
          </Link>

          <Link 
          onClick={() => setIsMenuOpen((prev) => !prev)}
          to="/">
            <div className="flex items-center justify-between" dir="rtl">
              <div className="font-[400] text-[20px] text-header-menu-text">
                اساتید
              </div>
              <div className="font-[400] text-[16px] text-header-menu-text-secondary">
                اساتید برتر ما
              </div>
            </div>
          </Link>

          <Link 
          onClick={() => setIsMenuOpen((prev) => !prev)}
          to="/">
            <div className="flex items-center justify-between" dir="rtl">
              <div className="font-[400] text-[20px] text-header-menu-text">
                اخبار و مقالات
              </div>
              <div className="font-[400] text-[16px] text-header-menu-text-secondary">
                اخبار و مقالات
              </div>
            </div>
          </Link>

          <Link 
          onClick={() => setIsMenuOpen((prev) => !prev)}
          to="/">
            <div className="flex items-center justify-between" dir="rtl">
              <div className="font-[400] text-[20px] text-header-menu-text">
                ارتباط با ما
              </div>
              <div className="font-[400] text-[16px] text-header-menu-text-secondary">
                با ما در ارتباط باشید
              </div>
            </div>
          </Link>
          <div className="h-px w-full bg-gray-300"></div>

          <div className="flex items-center justify-center gap-3">
            <img
              src="/headerLogo.png"
              alt="لوگو"
              className="h-[40px] w-[198px]"
            />
          </div>
</div>
    
    </div>
  );
};

export default Header;
