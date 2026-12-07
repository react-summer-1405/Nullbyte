
import { useDispatch } from "react-redux";
import CheckBox from "../../../../../atom/codeInput/CheckBox";
import FilterHeader from "../../../../../molecule/filterHeaderSection/FilterHeader";
import { useState } from "react";
import { setRowsOfPage } from "../../../../../store/courses/CoursesStateManagment";
import { useCourseLevel } from "../../hooks/Usecourses";
import Button from "../../../../../atom/button/Button";
import { Form, Formik } from "formik";
import InputAtom from "../../../../../atom/codeInput/InputAtom";
import SearchBar from "../searchBar/SearchBar";
import { useTranslation } from "react-i18next";
import i18n from "i18next";
const CourseLevel = () => {

  const { t } = useTranslation("courseFilters");
  
console.log("Language:", i18n.language);
console.log("Course level:", t("courseLevel.title"));

  const [open, setopen] = useState(true);
  const { data, isLoading, isFetching } = useCourseLevel();
  const [checkedLevel, setcheckedLevel] = useState([]);
  const [open2, setopen2] = useState(false);

  const levels = data?.data ?? [];
  const showSkeleton = isLoading || isFetching;

  const dispatch = useDispatch();

  const handleChecked = (id) => {
    const newLevel = checkedLevel.includes(id)
      ? checkedLevel.filter((selected) => selected !== id)
      : [id];

    setcheckedLevel(newLevel);

    dispatch(
      setRowsOfPage({
        key: "courseLevelId",
        value: String(newLevel),
      }),
    );
  };

  return (
    <div
      className={`w-74  ${open ? "max-h-0" : "max-h-10"} ${
        open2 ? "max-h-300 scrollbar-none" : ""
      } scrollbar-none duration-500 overflow-y-hidden cursor-pointer border-b border-[#CCCCCC]`}
    >
      <div
        onClick={() => {
          setopen((prev) => !prev);
          if (open == false && open2 == true) {
            setopen(true);
            setopen2(false);
          }
          if (open == true && open2 == true) {
            setopen(false);
            setopen2(false);
          }
        }}
      >
        <FilterHeader open={open} text={t("courseLevel.title")} />
        <SearchBar text={t("courseLevel.searchPlaceholder")} />
      </div>

      <div className={`${open2 ? "max-h-400" : ""} max-h-35 overflow-hidden`}>
        {showSkeleton ? (
          <div className="flex flex-col gap-4 py-3 ">
            {Array.from({ length: 4 }).map((_, index) => (
              <div key={index} className="flex items-center gap-3">
                <div className="h-5 w-5 shrink-0 rounded-md bg-[#E4E4E4]" />
                <div className="h-4 w-32 rounded-md bg-[#E4E4E4]" />
              </div>
            ))}
          </div>
        ) : (
          levels.map((value) => (
            <CheckBox
              key={value.id}
              setrememberMe={() => handleChecked(value.id)}
              rememberMe={checkedLevel.includes(value.id)}
              text={value.levelName}
            />
          ))
        )}
      </div>

      <Button
        onClick={() => {
          if (open) {
            setopen2((prev) => !prev);
          } else {
            setopen2(false);
          }
        }}
        className={"cursor-pointer"}
      >
        <p className="text-primary-default">
          {open2
            ? t("courseLevel.showLess")
            : t("courseLevel.showMore")}
        </p>
      </Button>
    </div>
  );
};

export default CourseLevel;
