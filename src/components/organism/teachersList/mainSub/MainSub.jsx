
import { useTranslation } from "react-i18next";
import HeroTeacher from "../../../../../public/images/teacher hero.png";

const MainSub = () => {
  const { t } = useTranslation("teachersMainSub");

  return (
    <div className="flex flex-row-reverse max-sm:flex-col max-sm:gap-8 gap-5 justify-center items-center">
      <div className="relative">
        <img
          className="max-sm:w-87 max-sm:h-75"
          src={HeroTeacher}
          alt={t("imageAlt")}
        />
      </div>

      <div className="flex justify-center gap-4 items-center flex-col">
        <div>
          <div className="relative">
            <p className="text-[32px] max-sm:text-[24px] font-bold text-text-form">
              {t("title")}
            </p>
          </div>

          <div>
            <svg
              width="178"
              height="28"
              viewBox="0 0 178 28"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="max-sm:hidden text-primary-default"
            >
              <path
                d="M177.176 9.29354C180.791 -5.82749 47.2656 -1.17185 1.72956 16.4031C-0.71557 16.9804 -0.0777136 19.3983 2.50916 18.8209C65.5509 6.94802 110.024 5.54057 150.847 6.94802C210.31 9.29354 77.4222 16.1866 69.449 22.8991C67.9915 24.1261 67.181 27.7349 72.3902 27.2297C123.065 18.9655 174.631 19.9398 177.176 9.29354Z"
                fill="#0CBDE2"
                strokeWidth="0.39057"
                stroke="currentColor"
              />
            </svg>
          </div>
        </div>

        <div className="relative">
          <p className="max-sm:w-[288px] max-sm:h-36 text-[16px] text-text-neutral w-141 h-24 dark:text-white">
            {t("description")}
          </p>
        </div>
      </div>
    </div>
  );
};

export default MainSub;
