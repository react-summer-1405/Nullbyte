import ViewCard from "./viewCard/ViewCard";
import CourseSearch from "./searches/CourseSearch";
import Trend from "./trend/Trend";

const CourseListHeader = ({ onChange, isLoading }) => {
  return (
    <div className=" relative max-sm:-mx-9 w-full   max-sm:sticky top-5 z-1000   flex">
      <div className=" justify-between  w-full relative   h-13 flex  gap-5  ">
        <ViewCard />

        <CourseSearch isLoading={isLoading} onChange={onChange} />

        <Trend />
      </div>
    </div>
  );
};

export default CourseListHeader;
