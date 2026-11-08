import Category from "./category/Category";
import CourseHoliding from "./courseHolding/CourseHoliding";
import CourseLevel from "./courseLevel/CourseLevel";
import PriceRange from "./range/PriceRange";
import TeachersFilter from "./teachersFilter/TeachersFilter";

const CourseFilter = () => {
  return (
    <div className=" max-sm:hidden w-80  h-full gap-4    flex flex-col  sticky top-7 bg-header-background p-3 items-center  drop-shadow-2xl   rounded-2xl  ">
      <Category />
      <CourseLevel />
      <CourseHoliding />
      <PriceRange />

      <TeachersFilter />
    </div>
  );
};

export default CourseFilter;
