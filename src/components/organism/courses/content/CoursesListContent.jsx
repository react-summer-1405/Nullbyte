import CourseFilter from "./courseFilter/CourseFilter";
import CourseMain from "./courseList/CourseMain";
const CoursesListContent = () => {
  return (
    <div className=" flex flex-row justify-between gap-5 pt-[2vw] px-[3vw]  ">
      <CourseFilter />
      <CourseMain />
    </div>
  );
};

export default CoursesListContent;
