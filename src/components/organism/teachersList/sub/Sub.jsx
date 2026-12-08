
import { useTranslation } from "react-i18next";

const Sub = () => {
  const { t } = useTranslation("teachersSub");

  return (
    <div className="flex gap-4 items-center max-sm:hidden flex-col w-141 h-44">
      <div className="flex flex-col justify-center">
        <div className="relative">
          <p className="text-[32px] text-text-header font-bold">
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
            className="text-primary-default"
          >
            <path
              d="M177.176 9.29354C180.791 -5.82749 47.2656 -1.17185 1.72956 16.4031C-0.71557 16.9804 -0.0777136 19.3983 2.50916 18.8209C65.5509 6.94802 110.024 5.54057 150.847 6.94802C210.31 9.29354 77.4222 16.1866 69.449 22.8991C67.9915 24.1261 67.7349 27.7349 72.3902 27.2297C123.065 18.9655 174.631 19.9398 177.176 9.29354Z"
              fill="#0CBDE2"
              strokeWidth="0.39057"
              stroke="currentColor"
            />
          </svg>
        </div>
      </div>

      <div className="relative w-full h-24">
        <p className="w-full h-24 text-text-neutral dark:text-white">
          {t("description")}
        </p>
      </div>
    </div>
  );
};

export default Sub;
