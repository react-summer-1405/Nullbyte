import CourseFilter from "./courseFilter/CourseFilter";
import CourseMain from "./courseList/CourseMain";
const CoursesListContent = () => {
  return (
    <div className=" w-325.25 h-[1896px] border flex  gap-9 ">
      <CourseFilter />
      <CourseMain />
    </div>
  );
};

export default CoursesListContent;
