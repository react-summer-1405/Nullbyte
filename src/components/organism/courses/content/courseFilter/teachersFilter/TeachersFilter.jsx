
import { Form, Formik } from "formik";
import InputAtom from "../../../../../atom/codeInput/InputAtom";
import FilterHeader from "../../../../../molecule/filterHeaderSection/FilterHeader";
import CheckBox from "../../../../../atom/codeInput/CheckBox";
import { useState } from "react";
import { useTeachers } from "../../hooks/Usecourses";
import { useTranslation } from "react-i18next";

const TeachersFilter = () => {
  const { t } = useTranslation("courseFilters");

  const [open, setopen] = useState(true);
  const [text, settext] = useState("");
  const { data } = useTeachers();
  const teachers = data ?? [];

  const handleSearch = (value) => {
    settext(value.target.value);
  };

  const filterTeacher = teachers.filter((teacher) =>
    (teacher.fullName ?? "").includes(text),
  );

  return (
    <div
      className={`w-full ${open ? "max-h-35 overflow-y-auto" : ""} scrollbar-none duration-500 max-h-10 overflow-hidden cursor-pointer  border-b border-[#CCCCCC] pb-4`}
    >
      <div onClick={() => setopen((prev) => !prev)}>
        <FilterHeader open={open} text={t("teachers.title")} />
      </div>
      <div className="my-1">
        <Formik>
          <Form>
            <InputAtom
              onChange={handleSearch}
              placeholder={t("teachers.searchPlaceholder")}
              className={
                "w-73 h-10 outline-none rounded-xl placeholder-form-text-timer"
              }
            >
              <svg
                width="22"
                height="22"
                viewBox="0 0 22 22"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="text-filter-icon"
              >
                <path
                  d="M5.25 16.25L0.75 20.75"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke="currentColor"
                />
                <path
                  d="M2.75 9.75C2.75 4.77944 6.77944 0.75 11.75 0.75C16.7206 0.75 20.75 4.77944 20.75 9.75C20.75 14.7206 16.7206 18.75 11.75 18.75C6.77944 18.75 2.75 14.7206 2.75 9.75Z"
                  stroke-width="1.5"
                  stroke-linejoin="round"
                  stroke="currentColor"
                />
              </svg>
            </InputAtom>
          </Form>
        </Formik>
      </div>
      <div className="">
        {filterTeacher.map((value, index) => {
          return (
            <div key={index}>
              <CheckBox text={value.fullName} />
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default TeachersFilter;
