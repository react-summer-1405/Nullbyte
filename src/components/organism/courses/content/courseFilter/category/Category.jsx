import useTechnologies from "../../../../../../core/hooks/useTechnologies";
import CheckBox from "../../../../../atom/codeInput/CheckBox";
import FilterHeader from "../../../../../molecule/filterHeaderSection/FilterHeader";
import { useState } from "react";
import SearchBar from "../searchBar/SearchBar";
import { useDispatch } from "react-redux";
import { setRowsOfPage } from "../../../../../store/courses/CoursesStateManagment";

const Category = () => {
  const [open, setopen] = useState(true);
  const [checkedIds, setCheckedIds] = useState([]);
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
      className={`w-74 overflow-hidden ${
        open ? "max-h-55 overflow-y-auto" : ""
      } max-h-8 duration-500 scrollbar-none border-b border-[#CCCCCC]`}
    >
      <div
        className="sticky top-0 bg-header-background z-10000"
        onClick={() => setopen((prev) => !prev)}
      >
        <FilterHeader open={open} text={"دسته بندی"} />
        <SearchBar />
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
    </div>
  );
};

export default Category;