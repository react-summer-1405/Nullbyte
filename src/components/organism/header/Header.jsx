import { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import Button from "../../atom/button/Button.jsx";
import HeaderSkeleton from "./HeaderSkeleton";
import useProfile from "../../../core/hooks/useProfile";

const Header = () => {
  const { data: profileData } = useProfile();

  const [showSkeleton, setShowSkeleton] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSkeleton(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  const [isLoggedIn, setIsLoggedIn] = useState(
    !!localStorage.getItem("token")
  );

  useEffect(() => {
    const handleAuthChange = () => {
      setIsLoggedIn(!!localStorage.getItem("token"));
    };

    window.addEventListener("authChanged", handleAuthChange);

    return () => {
      window.removeEventListener("authChanged", handleAuthChange);
    };
  }, []);

  const [isDark, setIsDark] = useState(() =>
    document.documentElement.classList.contains("dark")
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
    { label: "دوره‌ها", to: "/courses" },
    { label: " اساتید", to: "/teacherslist" },
    { label: " اخبار و مقالات ", to: "/newsList" },
    { label: "  ارتباط با ما  ", to: "/contractus" },
  ];

  if (showSkeleton) {
    return <HeaderSkeleton />;
  }

  return (
    <div className="@container relative px-[3vw] pt-[2vw]">
      <header
        dir="rtl"
        style={{ backgroundColor: "var(--header-background)" }}
        className="top-[2vw] left-[3vw] right-[3vw] z-50 flex h-[80px] w-auto justify-between rounded-2xl shadow-card sm:px-4 lg:px-8"
      >
        <div className="mx-auto flex w-full max-w-350 items-center justify-between">
          <img
            src="/headerLogo.png"
            alt="لوگو"
            className="m-1 hidden h-[40px] w-[200px] sm:block"
          />

          <img
            src="/Logo.png"
            alt="لوگوی موبایل"
            className="m-5 block h-[40px] w-[42px] sm:hidden"
          />

          <nav
            ref={navRef}
            dir="rtl"
            onMouseLeave={() => {
              const active = itemRefs.current[activeItem];
              const nav = navRef.current;

              if (active && nav) {
                setIndicator({
                  left:
                    nav.clientWidth - active.offsetLeft - active.offsetWidth,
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
                className="relative whitespace-nowrap py-2 text-[14px] font-bold leading-normal text-header-text"
              >
                {item.label}
              </Link>
            ))}

            <span
              className="pointer-events-none absolute bottom-0 h-1 rounded-full bg-[#0cbde2] transition-all duration-300 ease-in-out"
              style={{
                right: indicator.left,
                width: indicator.width,
                opacity: indicator.visible ? 1 : 0,
              }}
            />
          </nav>

          <div className="flex shrink-0 items-center justify-end gap-3 px-5">
            <button
              ref={themeButtonRef}
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? "فعال کردن تم روشن" : "فعال کردن تم تاریک"}
              className="hidden h-8 w-8 items-center justify-center rounded-full transition-colors hover:opacity-70 @[900px]:flex"
            >
              {isDark ? (
                <img
                  src="/dark-icon.svg"
                  alt="تغییر تم"
                  className="h-full w-full"
                />
              ) : (
                <img
                  src="/light-icon.svg"
                  alt="تغییر تم"
                  className="h-full w-full"
                />
              )}
            </button>

            {isLoggedIn ? (
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  aria-label="اعلانات"
                  className="flex h-8 w-8 items-center justify-center rounded-full transition-colors hover:opacity-70"
                >
                  {isDark ? (
                    <img
                      src="/Notification-dark.png"
                      alt=""
                      className="h-full w-full"
                    />
                  ) : (
                    <img
                      src="/Notification.png"
                      alt=""
                      className="h-full w-full"
                    />
                  )}
                </button>

                <Link to="/profile">
                  <img
                    src={
                      profileData?.currentPictureAddress ||
                      "/images/Profile(2).png"
                    }
                    alt="پروفایل کاربر"
                    className="h-12 w-12 rounded-full object-cover max-[800px]:h-9 max-[800px]:w-9"
                  />
                </Link>
              </div>
            ) : (
              <Link to="/login">
                <Button
                  theme="light_default_primary"
                  className="whitespace-nowrap rounded-2xl px-5 py-3 text-sm font-bold hover:bg-primary-hover"
                >
                  ورود یا ثبت‌ نام
                </Button>
              </Link>
            )}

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
        className={`fixed bottom-0 left-0 right-0 z-[100] flex flex-col gap-6 rounded-t-[28px] bg-header-background p-6 shadow-[0_-3px_15px_rgba(0,0,0,0.08)] transition-all duration-700 ease-in-out @[900px]:hidden ${
          isMenuOpen
            ? "translate-y-0 opacity-100"
            : "translate-y-70 pointer-events-none opacity-0"
        }`}
      >
        <div className="flex h-[30px] w-full justify-center">
          <div className="h-[6px] w-[50px] rounded-[50px] bg-rectangle-border" />
        </div>

        {[
          { title: "خانه", description: "صفحه اصلی", to: "/" },
          { title: "دوره‌ها", description: "دوره‌های ما", to: "/courses" },
          { title: "اساتید", description: "اساتید برتر ما", to: "/" },
          {
            title: "اخبار و مقالات",
            description: "اخبار و مقالات",
            to: "/",
          },
          {
            title: "ارتباط با ما",
            description: "با ما در ارتباط باشید",
            to: "/contractus",
          },
        ].map((item) => (
          <Link
            key={item.title}
            onClick={() => setIsMenuOpen(false)}
            to={item.to}
          >
            <div className="flex items-center justify-between" dir="rtl">
              <div className="text-[20px] font-normal text-header-menu-text">
                {item.title}
              </div>

              <div className="text-[16px] font-normal text-header-menu-text-secondary">
                {item.description}
              </div>
            </div>
          </Link>
        ))}

        <div className="h-px w-full bg-gray-300" />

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
