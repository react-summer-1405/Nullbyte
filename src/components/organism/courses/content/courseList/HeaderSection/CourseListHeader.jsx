import ViewCard from "./viewCard/ViewCard";
import CourseSearch from "./searches/CourseSearch";
import Trend from "./trend/Trend";
const CourseListHeader = ({ onChange }) => {
  return (
    <div>
      <div className="w-235 h-13 flex gap-2  bg-header-background  ">
        <ViewCard />
        <CourseSearch onChange={onChange} />
        <Trend />
      </div>
    </div>
  );
};

export default CourseListHeader;
