import { useSelector } from "react-redux";
import CourseListHeader from "./HeaderSection/CourseListHeader";
import CardDefault from "./courseCard/CardDefault";
import CardList from "./courseCard/CardList";
import { getCourses } from "../../../../../core/service/courseList/CourseList";
import { useQuery } from "@tanstack/react-query";
const CourseMain = () => {
  const view = useSelector((state) => state.view.view);
  console.log(view);
  const { data } = useQuery({
    queryKey: ["course"],
    queryFn: () => getCourses({ PageNumber: 1, RowsOfPage: 4 }),
  });
  const courses = data?.courseFilterDtos ?? [];
  return (
    <div className="border flex flex-col  gap-10">
      <CourseListHeader />
      <div className="border w-full h-[1808px]">
        {courses.map((value) =>
          view === "grid" ? (
            <CardDefault
              key={value.courseId}
              title={value.title}
              teacherName={value.teacherName}
              describe={value.miniDescribe}
              costPrice={value.cost}
              capacity={value.capacity}
            />
          ) : (
            <CardList key={value.courseId} />
          ),
        )}
      </div>
    </div>
  );
};

export default CourseMain;
