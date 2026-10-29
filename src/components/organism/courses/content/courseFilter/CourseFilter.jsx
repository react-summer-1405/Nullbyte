import Category from "./category/Category";
import CourseHoliding from "./courseHolding/CourseHoliding";
import CourseLevel from "./courseLevel/CourseLevel";
import PriceRange from "./range/PriceRange";
import TeachersFilter from "./teachersFilter/TeachersFilter";

const CourseFilter = () => {
  return (
    <div className="w-81 max-sm:hidden  max-h-300 min-h-60 sticky top-0 bg-header-background py-4 drop-shadow-2xl   rounded-2xl p-3 ">
      <Category />
      <CourseLevel />
      <CourseHoliding />
      <PriceRange />

      <TeachersFilter />
    </div>
  );
};

export default CourseFilter;
