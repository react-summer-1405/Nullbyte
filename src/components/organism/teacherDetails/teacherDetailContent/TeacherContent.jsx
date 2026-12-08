
import CardDefault from "../../courses/content/courseList/courseCard/CardDefault";
import CardDefaultSkeleton from "../../courses/content/courseList/courseCard/CardDefaultSkeleton";
import Pagination from "../../../molecule/Pagination/Pagination";
import { useState } from "react";
import { useTranslation } from "react-i18next";

const TeacherContent = ({ courses = [], teacherName, showSkeleton }) => {
  const { t } = useTranslation("teacherDetails");

  const [currentPage, setCurrentPage] = useState(1);

  if (currentPage == 1) {
    courses = courses.slice(0, 8);
  }

  if (currentPage == 2) {
    courses = courses.slice(8);
  }

  return (
    <div className="flex flex-col gap-9 items-center">
      <div>
        {showSkeleton ? (
          <span className="block h-8 w-40 rounded-md bg-[#E4E4E4] animate-pulse" />
        ) : (
          <h2 className="text-[32px] font-bold text-text-form">
            {t("teacherContent.title")}
          </h2>
        )}

        <div>
          <svg
            width="178"
            height="28"
            viewBox="0 0 178 28"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M177.176 9.29354C180.791 -5.8275 47.2656 -1.17185 1.72956 16.4031C-0.71557 16.9804 -0.0777136 19.3983 2.50916 18.8209C65.5509 6.94801 110.024 5.54056 150.847 6.94801C210.31 9.29354 77.4222 16.1866 69.449 22.8991C67.9915 24.1261 67.181 27.7349 72.3902 27.2297C123.065 18.9654 174.631 19.9398 177.176 9.29354Z"
              fill="#0CBDE2"
              strokeWidth="0.39057"
              stroke="#0CBDE2"
            />
          </svg>
        </div>
      </div>

      <div className="flex flex-row justify-center flex-wrap gap-7.5">
        {showSkeleton
          ? (courses.length > 0 ? courses : Array(4).fill(null)).map(
              (_, index) => <CardDefaultSkeleton key={index} />,
            )
          : courses
              .slice(0, 8)
              .map((value) => (
                <CardDefault
                  key={value.courseId}
                  courseId={value.courseId}
                  title={value.title}
                  teacherName={teacherName}
                  describe={value.miniDescribe}
                  capacity={"50"}
                  costPrice={"5000000"}
                  rating={4}
                />
              ))}
        ,
        <Pagination
          totalPages={2}
          onPageChange={setCurrentPage}
          currentPage={currentPage}
        />
      </div>
    </div>
  );
};

export default TeacherContent;
