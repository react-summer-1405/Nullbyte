import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";

const MobilePanelNav = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <>
      {/* منوی بازشونده */}
      {isMenuOpen && (
        <>
          <div
            onClick={closeMenu}
            className="fixed inset-0 z-40 bg-black/30"
          />

          <div className="fixed bottom-24 left-4 right-4 z-50 rounded-3xl bg-header-background p-4 shadow-2xl">
            <div className="flex flex-col gap-3">
              <NavLink
                to="/userfavoritecourses"
                onClick={closeMenu}
                className="rounded-xl p-3 text-text-form hover:bg-light-gray"
              >
                علاقه‌مندی دوره‌ها
              </NavLink>

              <NavLink
                to="/userfavoritenews"
                onClick={closeMenu}
                className="rounded-xl p-3 text-text-form hover:bg-light-gray"
              >
                علاقه‌مندی مقالات
              </NavLink>

              <button
                onClick={handleLogout}
                className="rounded-xl p-3 text-right text-danger-default hover:bg-light-gray"
              >
                خروج از حساب
              </button>
            </div>
          </div>
        </>
      )}

      {/* نوار پایین موبایل */}
      <div className="fixed bottom-3 left-3 right-3 z-50 flex h-16 items-center justify-around rounded-full bg-header-background shadow-xl">
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className={`flex h-12 w-12 items-center justify-center rounded-full ${
            isMenuOpen ? "bg-primary-default text-white" : "text-text-form"
          }`}
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <circle cx="5" cy="12" r="1.5" />
            <circle cx="12" cy="12" r="1.5" />
            <circle cx="19" cy="12" r="1.5" />
          </svg>
        </button>

        <NavLink
          to="/profile"
          className={({ isActive }) =>
            `flex h-12 w-12 items-center justify-center rounded-full ${
              isActive ? "bg-primary-default text-white" : "text-text-form"
            }`
          }
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <circle cx="12" cy="8" r="4" />
            <path d="M4 21c0-4 3.5-6 8-6s8 2 8 6" />
          </svg>
        </NavLink>

        <NavLink
          to="/userreserved"
          className={({ isActive }) =>
            `flex h-12 w-12 items-center justify-center rounded-full ${
              isActive ? "bg-primary-default text-white" : "text-text-form"
            }`
          }
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 2l2 3 4-1 1 4 3 2-2 3 1 4-4 1-2 3-3-2-4 1-1-4-3-2 2-3-1-4 4-1z" />
            <path d="M12 8v4l3 2" />
          </svg>
        </NavLink>

        <NavLink
          to="/usercourses"
          className={({ isActive }) =>
            `flex h-12 w-12 items-center justify-center rounded-full ${
              isActive ? "bg-primary-default text-white" : "text-text-form"
            }`
          }
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M5 3h14v18H5z" />
            <path d="M8 7h8M8 11h8M8 15h5" />
          </svg>
        </NavLink>

        <NavLink
          to="/dashboard"
          className={({ isActive }) =>
            `flex h-12 w-12 items-center justify-center rounded-full ${
              isActive ? "bg-primary-default text-white" : "text-text-form"
            }`
          }
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <rect x="3" y="3" width="8" height="8" rx="2" />
            <rect x="13" y="3" width="8" height="8" rx="2" />
            <rect x="3" y="13" width="8" height="8" rx="2" />
            <rect x="13" y="13" width="8" height="8" rx="2" />
          </svg>
        </NavLink>
      </div>
    </>
  );
};

export default MobilePanelNav;
