
import CourseFilter from "./CourseFilter/CourseFilter";
import CourseMain from "./courseList/CourseMain";

const CoursesListContent = ({
  isAIFinderOpen,
  onCloseAIFinder,
}) => {
  return (
    <div className="flex flex-row justify-between gap-5 pt-[2vw] px-[3vw]">
      <CourseFilter />

      <CourseMain
        isAIFinderOpen={isAIFinderOpen}
        onCloseAIFinder={onCloseAIFinder}
      />
    </div>
  );
};

export default CoursesListContent;
