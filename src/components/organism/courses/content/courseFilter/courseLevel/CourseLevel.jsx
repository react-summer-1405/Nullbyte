import { useDispatch } from "react-redux";
import CheckBox from "../../../../../atom/codeInput/CheckBox";
import FilterHeader from "../../../../../molecule/filterHeaderSection/FilterHeader";
import { useState } from "react";
import { setRowsOfPage } from "../../../../../store/courses/CoursesStateManagment";
import { useCourseLevel } from "../../hooks/Usecourses";
import Button from "../../../../../atom/button/Button";
const CourseLevel = () => {
  const [open, setopen] = useState(true);
  const { data } = useCourseLevel();
  const [checkedLevel, setcheckedLevel] = useState([]);
  const [open2, setopen2] = useState(false);
  const levels = data?.data ?? [];

  const dispatch = useDispatch();

  const handleChecked = (id) => {
    const newLevel = checkedLevel.includes(id)
      ? checkedLevel.filter((selected) => selected !== id)
      : [id];
    setcheckedLevel(newLevel);
    dispatch(
      setRowsOfPage({ key: "courseLevelId", value: String(checkedLevel) }),
    );
  };

  return (
    <div
      className={`w-74 ${open ? "max-h-70 " : "max-h-10"} ${open2 ? "max-h-300 scrollbar-none " : ""}scrollbar-none duration-500  overflow-y-auto  cursor-pointer  border-b border-[#CCCCCC] `}
    >
      <div onClick={() => setopen((prev) => !prev)}>
        <FilterHeader open={open} text={"سطح دوره"} />
      </div>
      <div className={`${open2 ? "max-h-400  " : ""}max-h-35 overflow-hidden`}>
        {levels.map((value) => {
          return (
            <CheckBox
              setrememberMe={() => handleChecked(value.id)}
              rememberMe={checkedLevel.includes(value.id)}
              text={value.levelName}
            />
          );
        })}
      </div>
      <Button
        onClick={() => {
          setopen2((prev) => !prev);
        }}
        className={"cursor-pointer"}
      >
        <p className="text-primary-default">
          {open2 ? "نمایش کمتر" : "نمایش بیشتر"}
        </p>
      </Button>
    </div>
  );
};

export default CourseLevel;
