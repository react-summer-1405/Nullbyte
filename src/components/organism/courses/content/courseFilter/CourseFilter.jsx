import Category from "./category/Category";
import PriceRange from "./range/PriceRange";
import SearchBar from "./searchBar/SearchBar";
import TeachersFilter from "./teachersFilter/TeachersFilter";

const CourseFilter = () => {
  return (
    <div className="w-80 h-169 bg-header-background  border rounded-2xl p-3 ">
      <SearchBar />
      <Category />
      <PriceRange />
      <TeachersFilter />
    </div>
  );
};

export default CourseFilter;
