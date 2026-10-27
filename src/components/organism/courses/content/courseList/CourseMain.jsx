import { useSelector } from "react-redux";
import CourseListHeader from "./HeaderSection/CourseListHeader";
import CardDefault from "./courseCard/CardDefault";
import CardList from "./courseCard/CardList";
import { getCourses } from "../../../../../core/service/courseList/CourseList";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
const CourseMain = () => {
  const view = useSelector((state) => state.view.view);
  const [text, setText] = useState("");

  const { data } = useQuery({
    queryKey: ["course"],
    queryFn: () => getCourses({ PageNumber: 1, RowsOfPage: 10 }),
    gcTime: 1000 * 60 * 30,
    staleTime: 1000 * 60 * 5,
  });

  const courses = data?.courseFilterDtos ?? [];

  const filteredCourses = courses.filter((course) =>
    (course.title ?? "").toLowerCase().includes(text.toLowerCase()),
  );

  const handleSearch = (value) => {
    setText(value);
  };

  return (
    <div className="flex justify-center items-center flex-col gap-2">
      <CourseListHeader onChange={handleSearch} />

      <div className="border flex gap-5 flex-wrap  overflow-auto scrollbar-none flex-row w-full h-[1808px]">
        {filteredCourses.map((value) =>
          view === "grid" ? (
            <CardDefault
              key={value.courseId}
              title={value.title}
              teacherName={value.teacherName}
              describe={value.miniDescribe}
              costPrice={value.cost}
              capacity={value.capacity}
              star={value.courseRate?.avg ?? 0}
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
            />
          ),
        )}
      </div>
    </div>
  );
};

export default CourseMain;
