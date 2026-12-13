
import { NavLink, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {Video } from "lucide-react";
import Button from "../../../atom/button/Button";
import Logo from "../../../atom/logo/logo";
import { Ticket } from "lucide-react";

const SidePanel = () => {
  const navigate = useNavigate();
  const { t, i18n } = useTranslation("sidePanel");

  const direction = i18n.dir(i18n.language);

  const navLinkClass = ({ isActive }) =>
    `w-57 h-14 rounded-full ${isActive ? "bg-primary-default text-white" : ""
    } justify-start px-5 items-center`;

  const iconClass = (isActive) =>
    `text-viewCard-icon ${isActive ? "!text-white" : ""}`;

  return (
    <div
      dir={direction}
      className="w-full text-text-form gap-77 max-h-350 flex flex-col items-start justify-between p-3 bg-header-background drop-shadow-2xl rounded-3xl"
    >
      <div className="flex relative top-6 flex-col gap-15 items-center">
        <Logo />

        <div className="flex flex-col gap-2 items-center">
          <NavLink to="/dashboard" className={navLinkClass}>
            {({ isActive }) => (
              <Button>
                <span>
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className={iconClass(isActive)}
                  >
                    <path d="M22 6.25C22 8.59721 20.0972 10.5 17.75 10.5C15.4028 10.5 13.5 8.59721 13.5 6.25C13.5 3.90279 15.4028 2 17.75 2C20.0972 2 22 3.90279 22 6.25Z" strokeWidth="1.5" stroke="currentColor" />
                    <path d="M10.5 6.25C10.5 8.59721 8.59721 10.5 6.25 10.5C3.90279 10.5 2 8.59721 2 6.25C2 3.90279 3.90279 2 6.25 2C8.59721 2 10.5 3.90279 10.5 6.25Z" strokeWidth="1.5" stroke="currentColor" />
                    <path d="M22 17.75C22 20.0972 20.0972 22 17.75 22C15.4028 22 13.5 20.0972 13.5 17.75C13.5 15.4028 15.4028 13.5 17.75 13.5C20.0972 13.5 22 15.4028 22 17.75Z" strokeWidth="1.5" stroke="currentColor" />
                    <path d="M10.5 17.75C10.5 20.0972 8.59721 22 6.25 22C3.90279 22 2 20.0972 2 17.75C2 15.4028 3.90279 13.5 6.25 13.5C8.59721 13.5 10.5 15.4028 10.5 17.75Z" strokeWidth="1.5" stroke="currentColor" />
                  </svg>
                </span>
                <p className="focus:text-white text-[17px]">{t("dashboard")}</p>
              </Button>
            )}
          </NavLink>

          <NavLink to="/usercourses" className={navLinkClass}>
            {({ isActive }) => (
              <Button>
                <span>
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className={iconClass(isActive)}
                  >
                    <path d="M20.5 16.9286V10C20.5 6.22876 20.5 4.34315 19.3284 3.17157C18.1569 2 16.2712 2 12.5 2H11.5C7.72876 2 5.84315 2 4.67157 3.17157C3.5 4.34315 3.5 6.22876 3.5 10V19.5" strokeWidth="1.5" strokeLinecap="round" stroke="currentColor" />
                    <path d="M20.5 17H6C4.61929 17 3.5 18.1193 3.5 19.5C3.5 20.8807 4.61929 22 6 22H20.5" strokeWidth="1.5" strokeLinecap="round" stroke="currentColor" />
                    <path d="M20.5 22C19.1193 22 18 20.8807 18 19.5C18 18.1193 19.1193 17 20.5 17" strokeWidth="1.5" strokeLinecap="round" stroke="currentColor" />
                    <path d="M15 7H9" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
                    <path d="M12 11H9" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
                  </svg>
                </span>
                <p className="focus:text-white text-[17px]">{t("myCourses")}</p>
              </Button>
            )}
          </NavLink>

          <NavLink to="/userreserved" className={navLinkClass}>
            {({ isActive }) => (
              <Button>
                <span>
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className={iconClass(isActive)}
                  >
                    <path d="M16.3083 4.38394C15.7173 4.38394 15.4217 4.38394 15.1525 4.28405C15.1151 4.27017 15.0783 4.25491 15.042 4.23828C14.781 4.11855 14.5721 3.90959 14.1541 3.49167C13.1922 2.52977 12.7113 2.04882 12.1195 2.00447C12.04 1.99851 11.96 1.99851 11.8805 2.00447C11.2887 2.04882 10.8077 2.52977 9.84585 3.49166C9.42793 3.90959 9.21897 4.11855 8.95797 4.23828C8.92172 4.25491 8.88486 4.27017 8.84747 4.28405C8.57825 4.38394 8.28273 4.38394 7.69171 4.38394H7.58269C6.07478 4.38394 5.32083 4.38394 4.85239 4.85239C4.38394 5.32083 4.38394 6.07478 4.38394 7.58269V7.69171C4.38394 8.28273 4.38394 8.57825 4.28405 8.84747C4.27017 8.88486 4.25491 8.92172 4.23828 8.95797C4.11855 9.21897 3.90959 9.42793 3.49166 9.84585C2.52977 10.8077 2.04882 11.2887 2.00447 11.8805C1.99851 11.96 1.99851 12.04 2.00447 12.1195C2.04882 12.7113 2.52977 13.1922 3.49166 14.1541C3.90959 14.5721 4.11855 14.781 4.23828 15.042C4.25491 15.0783 4.27017 15.1151 4.28405 15.1525C4.38394 15.4217 4.38394 15.7173 4.38394 16.3083V16.4173C4.38394 17.9252 4.38394 18.6792 4.85239 19.1476C5.32083 19.6161 6.07478 19.6161 7.58269 19.6161H7.69171C8.28273 19.6161 8.57825 19.6161 8.84747 19.7159C8.88486 19.7298 8.92172 19.7451 8.95797 19.7617C9.21897 19.8815 9.42793 20.0904 9.84585 20.5083C10.8077 21.4702 11.2887 21.9512 11.8805 21.9955C11.96 22.0015 12.04 22.0015 12.1195 21.9955C12.7113 21.9512 13.1922 21.4702 14.1541 20.5083C14.5721 20.0904 14.781 20.0904 15.042 19.7617C15.0783 19.7451 15.1151 19.7298 15.1525 19.7159C15.4217 19.6161 15.7173 19.6161 16.3083 19.6161H16.4173C17.9252 19.6161 18.6792 19.6161 19.1476 19.1476C19.6161 18.6792 19.6161 17.9252 19.6161 16.4173V16.3083C19.6161 15.7173 19.6161 15.4217 19.7159 15.1525C19.7298 15.1151 19.7451 15.0783 19.7617 15.042C19.8815 14.781 20.0904 14.5721 20.5083 14.1541C21.4702 13.1922 21.9511 12.7117 21.9955 12.1195C22.0015 12.04 22.0015 11.96 21.9955 11.8805C21.9511 11.2887 20.5083 9.84585 19.7617 8.95797C19.7451 8.92172 19.7298 8.88486 19.7159 8.84747C19.6161 8.57825 19.6161 8.28273 19.6161 7.69171V7.58269C19.6161 6.07478 19.6161 5.32083 19.1476 4.85239C18.6792 4.38394 17.9252 4.38394 16.4173 4.38394H16.3083Z" strokeWidth="1.5" stroke="currentColor" />
                    <path d="M12 8V12L14.8037 13.5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
                  </svg>
                </span>
                <p className="focus:text-white text-[17px]">{t("myReservations")}</p>
              </Button>
            )}
          </NavLink>

          <NavLink to="/payment" className={navLinkClass}>
            {({ isActive }) => (
              <Button>
                <span>
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className={iconClass(isActive)}
                  >
                    <path d="M16.3083 4.38394C15.7173 4.38394 15.4217 4.38394 15.1525 4.28405C15.1151 4.27017 15.0783 4.25491 15.042 4.23828C14.781 4.11855 14.5721 3.90959 14.1541 3.49167C13.1922 2.52977 12.7113 2.04882 12.1195 2.00447C12.04 1.99851 11.96 1.99851 11.8805 2.00447C11.2887 2.04882 10.8077 2.52977 9.84585 3.49166C9.42793 3.90959 9.21897 4.11855 8.95797 4.23828C8.92172 4.25491 8.88486 4.27017 8.84747 4.28405C8.57825 4.38394 8.28273 4.38394 7.69171 4.38394H7.58269C6.07478 4.38394 5.32083 4.38394 4.85239 4.85239C4.38394 5.32083 4.38394 6.07478 4.38394 7.58269V7.69171C4.38394 8.28273 4.38394 8.57825 4.28405 8.84747C4.27017 8.88486 4.25491 8.92172 4.23828 8.95797C4.11855 9.21897 3.90959 9.42793 3.49166 9.84585C2.52977 10.8077 2.04882 11.2887 2.00447 11.8805C1.99851 11.96 1.99851 12.04 2.00447 12.1195C2.04882 12.7113 2.52977 13.1922 3.49166 14.1541C3.90959 14.5721 4.11855 14.781 4.23828 15.042C4.25491 15.0783 4.27017 15.1151 4.28405 15.1525C4.38394 15.4217 4.38394 15.7173 4.38394 16.3083V16.4173C4.38394 17.9252 4.38394 18.6792 4.85239 19.1476C5.32083 19.6161 6.07478 19.6161 7.58269 19.6161H7.69171C8.28273 19.6161 8.57825 19.6161 8.84747 19.7159C8.88486 19.7298 8.92172 19.7451 8.95797 19.7617C9.21897 19.8815 9.42793 20.0904 9.84585 20.5083C10.8077 21.4702 11.2887 21.9512 11.8805 21.9955C11.96 22.0015 12.04 22.0015 12.1195 21.9955C12.7113 21.9512 13.1922 21.4702 14.1541 20.5083C14.5721 20.0904 14.781 20.0904 15.042 19.7617C15.0783 19.7451 15.1151 19.7298 15.1525 19.7159C15.4217 19.6161 15.7173 19.6161 16.3083 19.6161H16.4173C17.9252 19.6161 18.6792 19.6161 19.1476 19.1476C19.6161 18.6792 19.6161 17.9252 19.6161 16.4173V16.3083C19.6161 15.7173 19.6161 15.4217 19.7159 15.1525C19.7298 15.1151 19.7451 15.0783 19.7617 15.042C19.8815 14.781 20.0904 14.5721 20.5083 14.1541C21.4702 13.1922 21.9511 13.1922 21.9955 12.1195C22.0015 12.04 22.0015 11.96 22.0015 11.8805C21.9511 11.2887 20.5083 9.84585 19.7617 8.95797C19.7451 8.92172 19.7451 8.92172 19.7159 8.84747C19.6161 8.57825 19.6161 8.28273 19.6161 7.69171V7.58269C19.6161 6.07478 19.6161 5.32083 19.1476 4.85239C18.6792 4.38394 17.9252 4.38394 16.4173 4.38394H16.3083Z" strokeWidth="1.5" stroke="currentColor" />
                    <path d="M12 8V12L14.8037 13.5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
                  </svg>
                </span>
                <p className="focus:text-white text-[17px]">{t("myPayments")}</p>
              </Button>
            )}
          </NavLink>
          <NavLink to="/usercomments" className={navLinkClass}>
            {({ isActive }) => (
              <Button>
                <span>
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className={iconClass(isActive)}
                  >
                    <path
                      d="M8 10H16M8 14H13"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                    <path
                      d="M12 21C17.2467 21 21.5 16.7467 21.5 11.5C21.5 6.25329 17.2467 2 12 2C6.75329 2 2.5 6.25329 2.5 11.5C2.5 13.18 2.936 14.758 3.7 16.125L2.5 21.5L7.875 20.3C9.242 21.064 10.82 21.5 12 21.5"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <p className="focus:text-white text-[17px]">
                  {t("myComments")}
                </p>
              </Button>
            )}
          </NavLink>
          <NavLink to="/userfavoritecourses" className={navLinkClass}>
            {({ isActive }) => (
              <Button>
                <span>
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className={iconClass(isActive)}
                  >
                    <path d="M20.5 16.9286V10C20.5 6.22876 20.5 4.34315 19.3284 3.17157C18.1569 2 16.2712 2 12.5 2H11.5C7.72876 2 5.84315 2 4.67157 3.17157C3.5 4.34315 3.5 6.22876 3.5 10V19.5" strokeWidth="1.5" strokeLinecap="round" stroke="currentColor" />
                    <path d="M8 3V6.69003C8 7.43013 8 7.80019 8.23811 7.94371C8.24836 7.94989 8.25884 7.95571 8.26951 7.96115C8.51756 8.08746 8.84124 7.89707 9.4886 7.51629C9.97254 7.23164 10.2145 7.08931 10.4815 7.08447C10.4938 7.08425 10.5062 7.08425 10.5185 7.08447C10.7855 7.08931 11.0275 7.23164 11.5114 7.51629C12.1588 7.89746 12.4824 8.08747 12.7305 7.96115C12.7412 7.95571 12.7516 7.94989 12.7619 7.94372C13 7.80019 13 7.43013 13 6.69003V3" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
                    <path d="M20.5 17H6C4.61929 17 3.5 18.1193 3.5 19.5C3.5 20.8807 4.61929 22 6 22H20.5" strokeWidth="1.5" strokeLinecap="round" stroke="currentColor" />
                    <path d="M20.5 17C19.1193 17 18 18.1193 18 19.5C18 20.8807 19.1193 22 20.5 22" strokeWidth="1.5" strokeLinecap="round" stroke="currentColor" />
                  </svg>
                </span>
                <p className="focus:text-white w-[150px] text-[17px]">{t("favoriteCourses")}</p>
              </Button>
            )}
          </NavLink>

          <NavLink to="/userfavoritenews" className={({ isActive }) =>
            `w-57 h-14 rounded-full ${isActive ? "bg-primary-default text-white" : ""} justify-start px-3 items-center`
          }>
            {({ isActive }) => (
              <Button>
                <span>
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className={iconClass(isActive)}
                  >
                    <path d="M4 13.0004V14.5446C4 17.7896 4 19.4121 4.88607 20.5111C5.06508 20.7331 5.26731 20.9354 5.48933 21.1144C6.58831 22.0004 8.21082 22.0004 11.4558 22.0004C12.1614 22.0004 12.5141 22.0004 12.8372 21.8864C12.9044 21.8627 12.9702 21.8354 13.0345 21.8047C13.3436 21.6569 13.593 21.4074 14.0919 20.9085L18.8284 16.172C19.4065 15.5939 19.6955 15.3049 19.8478 14.9374C20 14.5698 20 14.1611 20 13.3436V10.0004C20 6.22919 20 4.34358 18.8284 3.172C17.7693 2.11284 16.1265 2.01122 13.0345 2.00146M13 21.5004V21.0004C13 18.172 13 16.7578 13.8787 15.8791C14.7574 15.0004 16.1716 15.0004 19 15.0004H19.5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
                    <path d="M4 8.4532V4.98748C4 3.57894 4 2.87467 4.43934 2.43709C4.87868 1.99951 5.58579 1.99951 7 1.99951C8.41421 1.99951 9.12132 1.99951 9.56066 2.43709C10 2.87467 10 3.57894 10 4.98748V8.4532C10 9.37314 10 9.83311 9.71208 9.96742C9.42416 10.1017 9.06938 9.80727 8.35982 9.21834L7.64018 8.62106C7.33408 8.36699 7.18103 8.23996 7 8.23996C6.81897 8.23996 6.66592 8.36699 6.35982 8.62106L5.64018 9.21834C4.93062 9.80727 4.57584 10.1017 4.28792 9.96742C4 9.83311 4 9.37314 4 8.4532Z" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
                  </svg>
                </span>
                <p className="focus:text-white text-[17px]">{t("favoriteArticles")}</p>
              </Button>
            )}
          </NavLink>

          
          <NavLink to="/assignments" className={navLinkClass}>
            {({ isActive }) => (
              <Button>
                <span>
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className={iconClass(isActive)}
                  >
                    <path d="M9 5h10a2 2 0 0 1 2 2v13H7a2 2 0 0 1-2-2V5" />
                    <path d="M5 5a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2" />
                    <path d="M9 9h8M9 13h8M9 17h5" />
                  </svg>
                </span>
                <p className="focus:text-white text-[17px]">
                  {t("assignments")}
                </p>
              </Button>
            )}
          </NavLink>
          <NavLink to="/usermeetings" className={navLinkClass}>
            {({ isActive }) => (
              <Button>
                <span>
                  <Video
                    size={24}
                    strokeWidth={1.5}
                    className={iconClass(isActive)}
                  />
                </span>

                <p className="focus:text-white text-[17px]">
                  کلاس‌های آنلاین
                </p>
              </Button>
            )}
          </NavLink>
<NavLink to="/usertickets" className={navLinkClass}>
  {({ isActive }) => (
    <Button>
      <span>
        <Ticket
          size={24}
          strokeWidth={1.5}
          className={iconClass(isActive)}
        />
      </span>
      <p className="focus:text-white text-[17px]">
        تیکت‌های من
      </p>
    </Button>
  )}
</NavLink>
          <NavLink to="/multiaccount" className={navLinkClass}>
            {({ isActive }) => (
              <Button>
                <span>
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className={iconClass(isActive)}
                  >
                    <path
                      d="M16 21V19C16 16.7909 14.2091 15 12 15H6C3.79086 15 2 16.7909 2 19V21"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                    <circle
                      cx="9"
                      cy="7"
                      r="4"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    />
                    <path
                      d="M19 8V14M16 11H22"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>

                <p className="focus:text-white w-[170px] flex justify-start  text-[17px]">
                  {t("multiAccount")}
                </p>
              </Button>
            )}
          </NavLink>
          <NavLink to="/twostepverify" className={navLinkClass}>
            {({ isActive }) => (
              <Button>
                <span className="relative left-2">
                  <svg
                    width="22"
                    height="26"
                    viewBox="0 0 18 22"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className={iconClass(isActive)}
                  >
                    <path d="M11.241 14.25H11.25M6.25 14.25H6.25897" strokeWidth="2" strokeLinecap="round" stroke="currentColor" />
                    <path d="M8.75 20.75C7.1653 20.75 5.72627 20.716 4.30966 20.6509C2.62613 20.5735 1.24269 19.265 1.01781 17.5947C0.871046 16.5047 0.75 15.3876 0.75 14.25C0.75 13.1124 0.871046 11.9953 1.01781 10.9053C1.24269 9.23502 2.62613 7.92649 4.30966 7.84909C5.72627 7.78397 7.1653 7.75 8.75 7.75C10.3347 7.75 11.7737 7.78397 13.1903 7.84909C14.8739 7.92649 16.2573 9.23502 16.4822 10.9053C16.629 11.9953 16.75 13.1124 16.75 14.25C16.75 15.3876 16.629 16.5047 16.4822 17.5947C16.2573 19.265 14.8739 20.5735 13.1903 20.6509C11.7737 20.716 10.3347 20.75 8.75 20.75Z" strokeWidth="1.5" stroke="currentColor" />
                    <path d="M4.25 7.75V5.25C4.25 2.76472 6.26472 0.75 8.75 0.75C11.2353 0.75 13.25 2.76472 13.25 5.25V7.75" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
                  </svg>
                </span>
                <p className="focus:text-white text-[17px]">{t("securitySettings")}</p>
              </Button>
            )}
          </NavLink>

          <NavLink to="/profile" className={navLinkClass}>
            {({ isActive }) => (
              <Button>
                <span>
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className={iconClass(isActive)}
                  >
                    <path d="M10.5 22H6.59087C5.04549 22 3.81631 21.248 2.71266 20.1966C0.453366 18.0441 4.1628 16.324 5.57757 15.4816C8.12805 13.9629 11.2057 13.6118 14 14.4281" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
                    <path d="M16.5 6.5C16.5 8.98528 14.4853 11 12 11C9.51472 11 7.5 8.98528 7.5 6.5C7.5 4.01472 9.51472 2 12 2C14.4853 2 16.5 4.01472 16.5 6.5Z" strokeWidth="1.5" stroke="currentColor" />
                    <path d="M18.4332 13.8485C18.7685 13.4851 18.9362 13.3035 19.1143 13.1975C19.5442 12.9418 20.0736 12.9339 20.5107 13.1765C20.6918 13.2771 20.8646 13.4537 21.2103 13.8067C21.5559 14.1598 21.7287 14.3364 21.8272 14.5214C22.0647 14.9679 22.0569 15.5087 21.8066 15.9478C21.7029 16.1298 21.5251 16.3011 21.1694 16.6437L16.9378 20.7194C16.2638 21.3686 15.9268 21.6932 15.5056 21.8577C15.0845 22.0222 14.6214 22.0101 13.6954 21.9859L13.5694 21.9826C13.2875 21.9752 13.1466 21.9715 13.0646 21.8785C12.9827 21.7855 12.9939 21.6419 13.0162 21.3548L13.0284 21.1988C13.0914 20.3906 13.1228 19.9865 13.2807 19.6232C13.4385 19.2599 13.7107 18.965 14.2552 18.375L18.4332 13.8485Z" strokeWidth="1.5" strokeLinejoin="round" stroke="currentColor" />
                  </svg>
                </span>
                <p className="focus:text-white text-[17px]">{t("profile")}</p>
              </Button>
            )}
          </NavLink>
        </div>
      </div>

      <div className="relative bottom-5">
        <Button
          onClick={() => {
            localStorage.removeItem("token");
            navigate("/");
          }}
          className="w-60 h-14 rounded-full border border-[#CCCCCC] text-danger-default justify-start px-5 items-center"
        >
          <span>
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="text-danger-default"
            >
              <path d="M15 17.625C14.9264 19.4769 13.3831 21.0494 11.3156 20.9988C10.8346 20.987 10.2401 20.8194 9.05112 20.484C6.18961 19.6768 3.70555 18.3203 3.10956 15.2815C3 14.723 3 14.0944 3 12.8373V11.1627C3 9.90561 3 9.27705 3.10956 8.71846C3.70555 5.67965 6.18961 4.32316 9.05112 3.51603C10.2401 3.18064 10.8346 3.01295 11.3156 3.00119C13.3831 2.95061 14.9264 4.52307 15 6.37501" strokeWidth="1.5" strokeLinecap="round" stroke="currentColor" />
              <path d="M21 12H10M21 12C21 11.2998 19.0057 9.99153 18.5 9.5M21 12C21 12.7002 19.0057 14.0085 18.5 14.5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
            </svg>
          </span>
          <p className="focus:text-white text-[17px]">{t("logout")}</p>
        </Button>
      </div>
    </div>
  );
};

export default SidePanel;
