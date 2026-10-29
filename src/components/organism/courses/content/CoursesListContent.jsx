import CourseFilter from "./courseFilter/CourseFilter";
import CourseMain from "./courseList/CourseMain";
const CoursesListContent = () => {
  return (
    <div className=" w-326 max-sm:w-[300px]  flex  gap-9 ">
      <CourseFilter />
      <CourseMain />
    </div>
  );
};

export default CoursesListContent;
