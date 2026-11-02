import { useDispatch, useSelector } from "react-redux";
import CourseListHeader from "./HeaderSection/CourseListHeader";
import CardDefault from "./courseCard/CardDefault";
import CardList from "./courseCard/CardList";
import { useState } from "react";
import { useCourses } from "../hooks/Usecourses";
import { setRowsOfPage } from "../../../../store/courses/CoursesStateManagment";
const CourseMain = () => {
  const dispatch = useDispatch();
  const view = useSelector((state) => state.view.view);
  const [text, setText] = useState("");

  const params = useSelector((state) => state.params);
  const { data } = useCourses(params);
  const courses = data?.courseFilterDtos ?? [];

  const filteredCourses = courses.filter((course) =>
    (course.title ?? "").toLowerCase().includes(text.toLowerCase()),
  );

  const handleSearch = (value) => {
    dispatch(setRowsOfPage({ key: "RowsOfPage", value: "5" }));
    setText(value);
    dispatch(setRowsOfPage({ key: "Query", value: text }));
  };

  return (
    <div className="flex  flex-col gap-10">
      <CourseListHeader onChange={handleSearch} />

      <div className=" flex gap-5 flex-wrap max-sm:w-[369px]  max-h-1000 overflow-auto scrollbar-none flex-row w-full ">
        {filteredCourses.map((value) =>
          view === "grid" ? (
            <CardDefault
              key={value.courseId}
              title={value.title}
              teacherName={value.teacherName}
              describe={value.miniDescribe}
              costPrice={value.cost}
              capacity={value.capacity}
              rating={Number(value.courseRate.avg)}
              teacherId={value.teacherId}
              courseId={value.courseId}
            />
          ) : (
            <CardList
              key={value.courseId}
              title={value.title}
              teacherName={value.teacherName}
              describe={value.miniDescribe}
              costPrice={value.cost}
              capacity={value.capacity}
              star={value.courseRate?.avg ?? 0}
              price={value.cost}
              rating={Number(value.courseRate.avg)}
              courseId={value.courseId}
            />
          ),
        )}
      </div>
    </div>
  );
};

export default CourseMain;
