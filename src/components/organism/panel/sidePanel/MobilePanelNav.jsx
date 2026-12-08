
import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { Ticket } from "lucide-react";
import { useTranslation } from "react-i18next";

const MobilePanelNav = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();

  const { t, i18n } = useTranslation("sidePanel");
  const direction = i18n.dir(i18n.language);

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    closeMenu();
    navigate("/");
  };

  const menuLinkClass = ({ isActive }) =>
    `flex items-center rounded-xl p-3 transition-colors ${
      isActive
        ? "bg-primary-default text-white"
        : "text-text-form hover:bg-light-gray"
    }`;

  return (
    <>
      <div
        onClick={closeMenu}
        className={`fixed inset-0 z-40 bg-black/30 transition-opacity duration-300 ${
          isMenuOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      />

      <div
        dir={direction}
        className={`fixed bottom-24 left-4 right-4 z-50 max-h-[65vh] overflow-y-auto rounded-2xl bg-header-background p-4 shadow-2xl transition-all duration-300 ease-out ${
          isMenuOpen
            ? "translate-y-0 opacity-100 visible"
            : "translate-y-8 opacity-0 invisible pointer-events-none"
        }`}
      >
        <div className="flex flex-col gap-2">
          <NavLink
            to="/userfavoritecourses"
            onClick={closeMenu}
            className={menuLinkClass}
          >
            {t("favoriteCourses")}
          </NavLink>

          <NavLink
            to="/userfavoritenews"
            onClick={closeMenu}
            className={menuLinkClass}
          >
            {t("favoriteArticles")}
          </NavLink>

          <NavLink
            to="/payment"
            onClick={closeMenu}
            className={menuLinkClass}
          >
            {t("myPayments")}
          </NavLink>

          <NavLink
            to="/usercomments"
            onClick={closeMenu}
            className={menuLinkClass}
          >
            {t("myComments")}
          </NavLink>
<NavLink
  to="/usertickets"
  onClick={closeMenu}
  className={({ isActive }) =>
    `flex items-center gap-2 rounded-xl p-3 text-text-form hover:bg-light-gray ${
      isActive ? "bg-primary-default text-white" : ""
    }`
  }
>
  <Ticket size={20} strokeWidth={1.5} />
  تیکت‌های من
</NavLink>
          <NavLink
            to="/assignments"
            onClick={closeMenu}
            className="rounded-xl p-3 text-text-form hover:bg-light-gray"
          >
            {t("assignments")}
          </NavLink>


          <NavLink
            to="/multiaccount"
            onClick={closeMenu}
            className={menuLinkClass}
          >
            {t("multiAccount")}
          </NavLink>

          <NavLink
            to="/twostepverify"
            onClick={closeMenu}
            className={menuLinkClass}
          >
            {t("securitySettings")}
          </NavLink>

          <button
            onClick={handleLogout}
            className="rounded-xl p-3 text-start text-danger-default transition-colors hover:bg-light-gray"
          >
            {t("logout")}
          </button>
        </div>
      </div>

      <div
        dir={direction}
        className="fixed bottom-3 left-3 right-3 z-50 flex h-20 items-center justify-around rounded-[30px] bg-header-background shadow-2xl"
      >
        <button
          onClick={() => setIsMenuOpen((prev) => !prev)}
          className={`flex h-12 w-12 items-center justify-center rounded-full transition-transform duration-300 ${
            isMenuOpen
              ? "rotate-90 text-primary-default"
              : "rotate-0 text-text-form"
          }`}
        >
          <svg
            width="30"
            height="30"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <circle cx="5" cy="12" r="2" />
            <circle cx="12" cy="12" r="2" />
            <circle cx="19" cy="12" r="2" />
          </svg>
        </button>

        <NavLink
          to="/profile"
          className={({ isActive }) =>
            `flex h-16 w-16 items-center justify-center rounded-full ${
              isActive
                ? "bg-primary-default text-white"
                : "text-text-form"
            }`
          }
        >
          <svg
            width="30"
            height="30"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <circle cx="12" cy="8" r="4" />
            <path d="M4 21c0-4 3.5-6 8-6s8 2 8 6" />
          </svg>
        </NavLink>

        <NavLink
          to="/userreserved"
          className={({ isActive }) =>
            `flex h-16 w-16 items-center justify-center rounded-full ${
              isActive
                ? "bg-primary-default text-white"
                : "text-text-form"
            }`
          }
        >
          <svg
            width="30"
            height="30"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M16.3 4.38c-.6 0-.9 0-1.15-.1a2 2 0 0 1-.99-.79C13.2 2.53 12.7 2.05 12.12 2a1 1 0 0 0-.24 0c-.59.05-1.07.53-2.03 1.49-.42.42-.63.63-.89.75-.04.02-.07.04-.11.05-.27.1-.56.1-1.15.1h-.11c-1.51 0-2.27 0-2.73.47-.47.47-.47 1.22-.47 2.73v.11c0 .59 0 .89-.1 1.15-.02.04-.04.08-.05.11-.12.26-.33.47-.75.89-.96.96-1.44 1.44-1.49 2.03a1 1 0 0 0 0 .24c.05.59.53 1.07 1.49 2.03.42.42.63.63.75.89.02.04.04.07.05.11.1.27.1.56.1 1.15v.11c0 1.51 0 2.27.47 2.73.47.47 1.22.47 2.73.47h.11c.59 0 .89 0 1.15.1.04.02.08.04.11.05.26.12.47.33.89.75.96.96 1.44 1.44 2.03 1.49a1 1 0 0 0 .24 0c.59-.05 1.07-.53 2.03-1.49.42-.42.63-.63.89-.75.04-.02.07-.04.11-.05.27-.1.56-.1 1.15-.1h.11c1.51 0 2.27 0 2.73-.47.47-.47.47-1.22.47-2.73v-.11c0-.59 0-.89.1-1.15.02-.04.04-.08.05-.11.12-.26.33-.47.75-.89.96-.96 1.44-1.44 1.49-2.03a1 1 0 0 0 0-.24c-.05-.59-.53-1.07-1.49-2.03-.42-.42-.63-.63-.75-.89-.02-.04-.04-.07-.05-.11-.1-.27-.1-.56-.1-1.15v-.11c0-1.51 0-2.27-.47-2.73-.47-.47-1.22-.47-2.73-.47h-.11Z" />
            <path d="M12 8v4l2.8 1.5" />
          </svg>
        </NavLink>

        <NavLink
          to="/usercourses"
          className={({ isActive }) =>
            `flex h-16 w-16 items-center justify-center rounded-full ${
              isActive
                ? "bg-primary-default text-white"
                : "text-text-form"
            }`
          }
        >
          <svg
            width="30"
            height="30"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M20.5 16.9V10c0-3.77 0-5.66-1.17-6.83C18.16 2 16.27 2 12.5 2h-1c-3.77 0-5.66 0-6.83 1.17C3.5 4.34 3.5 6.23 3.5 10v9.5" />
            <path d="M20.5 17H6a3 3 0 0 0 0 6h14.5" />
            <path d="M20.5 22a2.5 2.5 0 0 1 0-5" />
            <path d="M15 7H9M12 11H9" />
          </svg>
        </NavLink>

        <NavLink
          to="/dashboard"
          className={({ isActive }) =>
            `flex h-16 w-16 items-center justify-center rounded-full ${
              isActive
                ? "bg-primary-default text-white"
                : "text-text-form"
            }`
          }
        >
          <svg
            width="30"
            height="30"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <circle cx="17.75" cy="6.25" r="4.25" />
            <circle cx="6.25" cy="6.25" r="4.25" />
            <circle cx="17.75" cy="17.75" r="4.25" />
            <circle cx="6.25" cy="17.75" r="4.25" />
          </svg>
        </NavLink>
      </div>
    </>
  );
};

export default MobilePanelNav;
