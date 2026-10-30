import FilterHeader from "../../../../../molecule/filterHeaderSection/FilterHeader";
import { useState } from "react";
import { useCourseType } from "../../hooks/Usecourses";
import CheckBox from "../../../../../atom/codeInput/CheckBox";
import { useDispatch } from "react-redux";
import { setRowsOfPage } from "../../../../../store/courses/CoursesStateManagment";
const CourseHoliding = () => {
  const [open, setopen] = useState(false);
  const [filter, setfilter] = useState([]);
  const { data } = useCourseType();
  const dispatch = useDispatch();
  const courseType = data?.data ?? [];

  const handleFilter = (id) => {
    const newFilter = filter.includes(id)
      ? filter.filter((selected) => selected !== id)
      : [id];

    setfilter(newFilter);
    dispatch(setRowsOfPage({ key: "CourseTypeId", value: String(filter) }));
  };

  return (
    <div
      className={`w-74 ${open ? "max-h-70 " : "max-h-10"} scrollbar-none duration-500  overflow-y-auto  cursor-pointer  border-b border-[#CCCCCC] `}
    >
      <div
        onClick={() => {
          setopen((prev) => !prev);
        }}
      >
        <FilterHeader open={open} text={"نحوه برگزاری"} />
      </div>
      <div>
        {courseType.map((value) => {
          return (
            <CheckBox
              rememberMe={filter.includes(value.id)}
              setrememberMe={() => handleFilter(value.id)}
              text={value.typeName}
            />
          );
        })}
      </div>
    </div>
  );
};

export default CourseHoliding;
