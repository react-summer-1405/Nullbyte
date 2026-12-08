
import useTechnologies from "../../../../../../core/hooks/useTechnologies";
import CheckBox from "../../../../../atom/codeInput/CheckBox";
import FilterHeader from "../../../../../molecule/filterHeaderSection/FilterHeader";
import { useState } from "react";
import SearchBar from "../searchBar/SearchBar";
import { useDispatch } from "react-redux";
import { setRowsOfPage } from "../../../../../store/courses/CoursesStateManagment";
import Button from "../../../../../atom/button/Button";
import { useTranslation } from "react-i18next";

const Category = () => {
  const { t } = useTranslation("courseFilters");

  const [open, setopen] = useState(true);
  const [checkedIds, setCheckedIds] = useState([]);
  const [open2, setopen2] = useState(false);
  const dispatch = useDispatch();

  const { data, isLoading, isFetching } = useTechnologies();
  const tech = data ?? [];
  const showSkeleton = isLoading || isFetching;

  const handleFilter = (id) => {
    const newTech = checkedIds.includes(id)
      ? checkedIds.filter((selected) => selected !== id)
      : [...checkedIds, id];

    setCheckedIds(newTech);
    dispatch(setRowsOfPage({ key: "ListTech", value: String(newTech) }));
    dispatch(setRowsOfPage({ key: "TechCount", value: newTech.length }));
  };

  return (
    <div
      className={` w-full overflow-hidden ${
        open ? "max-h-65 " : "h-8"
      } ${open2 ? "max-h-300" : "max-h-75"} max-h-8  scrollbar-none  border-[#CCCCCC]`}
    >
      <div
        className="sticky top-0 bg-header-background z-10000"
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
          console.log("openis:", open);
          console.log("open2 is:", open2);
        }}
      >
        <FilterHeader open={open} text={t("category.title")} />
        <SearchBar text={t("category.searchPlaceholder")} />
      </div>

      <div className={`${open2 ? "max-h-500" : ""} max-h-35 overflow-hidden`}>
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
          tech.map((value) => (
            <div key={value.id}>
              <CheckBox
                setrememberMe={() => handleFilter(value.id)}
                rememberMe={checkedIds.includes(value.id)}
                text={value.techName}
              />
            </div>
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
          console.log(open);
        }}
        className={"cursor-pointer duration-500"}
      >
        <p className="text-primary-default">
          {open2
            ? t("category.showLess")
            : t("category.showMore")}
        </p>
      </Button>
    </div>
  );
};

export default Category;
