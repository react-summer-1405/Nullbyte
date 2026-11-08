import ViewCard from "./viewCard/ViewCard";
import CourseSearch from "./searches/CourseSearch";
import Trend from "./trend/Trend";

const CourseListHeader = ({ onChange, isLoading }) => {
  return (
    <div className=" relative max-sm:-mx-9 w-full   max-sm:sticky top-0 z-1000    max-sm:w-[369px] flex">
      <div className=" justify-between  w-full relative   h-13 flex    ">
        <ViewCard />

        <CourseSearch isLoading={isLoading} onChange={onChange} />

        <Trend />
      </div>
    </div>
  );
};

export default CourseListHeader;
