import ViewCard from "./viewCard/ViewCard";
import CourseSearch from "./searches/CourseSearch";
import Trend from "./trend/Trend";
import Button from "../../../../../atom/button/Button";

const CourseListHeader = ({ onChange, isLoading }) => {
  return (
    <div className="flex relative max-sm:mx-[-35px] max-sm:sticky top-0 z-1000 bg-header-background max-sm:w-[369px] flex-row-reverse">
      <Button
        theme={"light_default_primary"}
        className={"rounded-2xl w-50 h-12 text-[16px] hidden max-sm:flex"}
      >
        <p className="text-[16px] font-regular">ترتیب و فیلتر</p>
      </Button>

      <div className="w-235 h-13 flex gap-2 max-sm:w-[369px]">
        <ViewCard />

        <CourseSearch
          isLoading={isLoading}
          onChange={onChange}
        />

        <Trend />
      </div>
    </div>
  );
};

export default CourseListHeader;