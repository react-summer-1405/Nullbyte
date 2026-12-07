
import FilterHeader from "../../../../../molecule/filterHeaderSection/FilterHeader";
import { useState } from "react";
import { useCourseType } from "../../hooks/Usecourses";
import CheckBox from "../../../../../atom/codeInput/CheckBox";
import { useDispatch } from "react-redux";
import { setRowsOfPage } from "../../../../../store/courses/CoursesStateManagment";
import SearchBar from "../searchBar/SearchBar";
import { useTranslation } from "react-i18next";

const CourseHoliding = () => {
  const { t } = useTranslation("courseFilters");

  const [open, setopen] = useState(true);
  const [filter, setfilter] = useState([]);

  const { data, isLoading, isFetching } = useCourseType();

  const dispatch = useDispatch();
  const courseType = data?.data ?? [];
  const showSkeleton = isLoading || isFetching;

  const handleFilter = (id) => {
    const newFilter = filter.includes(id)
      ? filter.filter((selected) => selected !== id)
      : [id];

    setfilter(newFilter);

    dispatch(
      setRowsOfPage({
        key: "CourseTypeId",
        value: String(newFilter),
      }),
    );
  };

  return (
    <div
      className={`w-full ${
        open ? "max-h-70" : "max-h-10"
      } scrollbar-none duration-500 overflow-y-auto cursor-pointer border-b border-[#CCCCCC]`}
    >
      <div
        onClick={() => {
          setopen((prev) => !prev);
        }}
      >
        <FilterHeader open={open} text={t("courseHolding.title")} />
        <SearchBar text={t("courseHolding.searchPlaceholder")} />
      </div>

      <div>
        {showSkeleton ? (
          <div className="flex flex-col gap-4 py-3 animate-pulse">
            {Array.from({ length: 4 }).map((_, index) => (
              <div key={index} className="flex items-center gap-3">
                <div className="h-5 w-5 shrink-0 rounded-md bg-[#E4E4E4]" />
                <div className="h-4 w-32 rounded-md bg-[#E4E4E4]" />
              </div>
            ))}
          </div>
        ) : (
          courseType.map((value) => (
            <CheckBox
              key={value.id}
              rememberMe={filter.includes(value.id)}
              setrememberMe={() => handleFilter(value.id)}
              text={value.typeName}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default CourseHoliding;
