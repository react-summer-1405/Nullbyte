
import { useState, useRef, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";

import Button from "../../atom/button/Button.jsx";
import useProfile from "../../../core/hooks/useProfile";

const Header = () => {
  const { t, i18n } = useTranslation("header");

  const direction = i18n.language === "fa" ? "rtl" : "ltr";

  const { data: profileData } = useProfile();
  const location = useLocation();

  const [isLoggedIn, setIsLoggedIn] = useState(
    !!localStorage.getItem("token"),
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
    document.documentElement.classList.contains("dark"),
  );

  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navRef = useRef(null);
  const themeButtonRef = useRef(null);
  const itemRefs = useRef([]);

  const [indicator, setIndicator] = useState({
    right: 0,
    width: 0,
    visible: false,
  });

  const navItems = [
    { key: "home", to: "/" },
    { key: "courses", to: "/courses" },
    { key: "teachers", to: "/teacherslist" },
    { key: "news", to: "/newsList" },
    { key: "contact", to: "/contractus" },
  ];

  const activeItem = navItems.findIndex((item) => {
    if (item.to === "/") {
      return location.pathname === "/";
    }

    if (item.to === "/courses") {
      return (
        location.pathname === "/courses" ||
        location.pathname.startsWith("/course/")
      );
    }

    if (item.to === "/newsList") {
      return (
        location.pathname === "/newsList" ||
        location.pathname.startsWith("/news/")
      );
    }

    return (
      location.pathname === item.to ||
      location.pathname.startsWith(`${item.to}/`)
    );
  });

  const updateIndicator = (index) => {
    const active = itemRefs.current[index];
    const nav = navRef.current;

    if (active && nav) {
      const navRect = nav.getBoundingClientRect();
      const activeRect = active.getBoundingClientRect();

      setIndicator({
        right: navRect.right - activeRect.right,
        width: activeRect.width,
        visible: true,
      });
    }
  };

  useEffect(() => {
    if (activeItem === -1) {
      setIndicator((prev) => ({
        ...prev,
        visible: false,
      }));

      return;
    }

    const nav = navRef.current;
    const active = itemRefs.current[activeItem];

    if (!nav || !active) return;

    const handleResize = () => {
      updateIndicator(activeItem);
    };

    const observer = new ResizeObserver(handleResize);

    observer.observe(nav);
    observer.observe(active);

    window.addEventListener("resize", handleResize);

    handleResize();

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", handleResize);
    };
  }, [activeItem, location.pathname, direction]);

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

  const mobileNavItems = [
    {
      key: "home",
      to: "/",
    },
    {
      key: "courses",
      to: "/courses",
    },
    {
      key: "teachers",
      to: "/teacherslist",
    },
    {
      key: "news",
      to: "/newsList",
    },
    {
      key: "contact",
      to: "/contractus",
    },
  ];

  return (
    <div
      dir={direction}
      className="@container relative px-[3vw] pt-[2vw]"
    >
      <header
        dir={direction}
        style={{ backgroundColor: "var(--header-background)" }}
        className="z-50 flex h-[80px] min-[1800px]:h-[120px] w-auto justify-between rounded-2xl shadow-card sm:px-4 lg:px-8"
      >
        <div className="mx-auto flex w-full items-center justify-between">
          <img
            src="/headerLogo.png"
            alt={t("logoAlt")}
            className="m-1 hidden h-[40px] w-[200px] min-[1800px]:w-[300px] min-[1800px]:h-[60px] sm:block"
          />

          <img
            src="/Logo.png"
            alt={t("mobileLogoAlt")}
            className="m-5 block h-[40px] w-[42px] sm:hidden"
          />

          <nav
            ref={navRef}
            dir={direction}
            onMouseLeave={() => {
              if (activeItem !== -1) {
                updateIndicator(activeItem);
              } else {
                setIndicator((prev) => ({
                  ...prev,
                  visible: false,
                }));
              }
            }}
            className="relative hidden w-[500px] items-center justify-center gap-6 @[900px]:flex"
          >
            {navItems.map((item, index) => (
              <Link
                key={item.key}
                ref={(el) => (itemRefs.current[index] = el)}
                to={item.to}
                onMouseEnter={() => updateIndicator(index)}
                onFocus={() => updateIndicator(index)}
                className="relative whitespace-nowrap py-2 text-[14px] min-[1800px]:text-[20px] font-bold leading-normal text-header-text"
              >
                {t(`nav.${item.key}`)}
              </Link>
            ))}

            <span
              className="pointer-events-none absolute bottom-0 h-1 rounded-full bg-[#0cbde2] transition-all duration-300 ease-in-out"
              style={{
                right: indicator.right,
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
              aria-label={
                isDark ? t("enableLightTheme") : t("enableDarkTheme")
              }
              className="hidden h-8 w-8 min-[1800px]:w-12 min-[1800px]:h-12 items-center justify-center rounded-full transition-colors hover:opacity-70 @[900px]:flex"
            >
              {isDark ? (
                <img
                  src="/dark-icon.svg"
                  alt={t("changeTheme")}
                  className="h-full w-full"
                />
              ) : (
                <img
                  src="/light-icon.svg"
                  alt={t("changeTheme")}
                  className="h-full w-full"
                />
              )}
            </button>

            {isLoggedIn ? (
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  aria-label={t("notifications")}
                  className="flex h-8 w-8 min-[1800px]:w-12 min-[1800px]:h-12 items-center justify-center rounded-full transition-colors hover:opacity-70"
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
                      "/images/Profile(1).png"
                    }
                    alt={t("userProfile")}
                    className="h-12 w-12 min-[1800px]:w-16 min-[1800px]:h-16 rounded-full object-cover max-[800px]:h-9 max-[800px]:w-9"
                  />
                </Link>
              </div>
            ) : (
              <Link to="/login">
                <Button
                  theme="light_default_primary"
                  className="whitespace-nowrap rounded-2xl px-5 py-3 text-sm font-bold hover:bg-primary-hover"
                >
                  {t("login")}
                </Button>
              </Link>
            )}

            <button
              onClick={() => setIsMenuOpen((prev) => !prev)}
              type="button"
              aria-label={t("menu")}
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
        dir={direction}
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

        {mobileNavItems.map((item) => (
          <Link
            key={item.key}
            onClick={() => setIsMenuOpen(false)}
            to={item.to}
          >
            <div
              className="flex items-center justify-between"
              dir={direction}
            >
              <div className="text-[20px] font-normal text-header-menu-text">
                {t(`mobileNav.${item.key}.title`)}
              </div>

              <div className="text-[16px] font-normal text-header-menu-text-secondary">
                {t(`mobileNav.${item.key}.description`)}
              </div>
            </div>
          </Link>
        ))}

        <div className="h-px w-full bg-gray-300" />

        <div className="flex items-center justify-center gap-3">
          <img
            src="/headerLogo.png"
            alt={t("logoAlt")}
            className="h-[40px] w-[198px]"
          />
        </div>
      </div>
    </div>
  );
};

export default Header;
