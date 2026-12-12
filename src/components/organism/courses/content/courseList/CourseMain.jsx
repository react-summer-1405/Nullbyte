
import { useDispatch, useSelector } from "react-redux";
import { useState } from "react";

import CourseListHeader from "./HeaderSection/CourseListHeader";
import CardDefault from "./courseCard/CardDefault";
import CardList from "./courseCard/CardList";
import CourseComparison from "./courseComparison/CourseComparison";

import { useCourses } from "../hooks/Usecourses";
import { setRowsOfPage } from "../../../../store/courses/CoursesStateManagment";

import SliderCardSkeleton from "../../../../molecule/courseCards/SliderCardSkeleton";
import CardDefaultSkeleton from "./courseCard/CardDefaultSkeleton";
import Pagination from "../../../../molecule/Pagination/Pagination";

const CourseMain = () => {
  const dispatch = useDispatch();

  const view = useSelector((state) => state.view.view);
  const params = useSelector((state) => state.params);

  const [text, setText] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const [selectedCourseIds, setSelectedCourseIds] = useState([]);
  const [isComparisonOpen, setIsComparisonOpen] = useState(false);

  const { data, isLoading, isFetching } = useCourses(params);

  const showSkeleton = isLoading || isFetching;
  const courses = data?.courseFilterDtos ?? [];
  const totalCount = data?.totalCount ?? 0;
const totalPages = Math.ceil(totalCount / Number(params.RowsOfPage || 6));

  const filteredCourses = courses.filter((course) =>
    (course.title ?? "").toLowerCase().includes(text.toLowerCase()),
  
  );
  console.log("RowsOfPage:", params.RowsOfPage);
console.log("PageNumber:", params.PageNumber);
console.log("API Courses:", courses.length);
console.log("Filtered Courses:", filteredCourses.length);
console.log("Total Count:", data?.totalCount);

  // انتخاب یا حذف دوره برای مقایسه
  const handleCompare = (courseId) => {
    const isSelected = selectedCourseIds.includes(courseId);

    if (isSelected) {
      const updatedCourses = selectedCourseIds.filter(
        (id) => id !== courseId,
      );

      setSelectedCourseIds(updatedCourses);

      if (updatedCourses.length < 2) {
        setIsComparisonOpen(false);
      }

      return;
    }

    if (selectedCourseIds.length >= 2) return;

    const updatedCourses = [...selectedCourseIds, courseId];

    setSelectedCourseIds(updatedCourses);
    if (updatedCourses.length === 2) {
      setIsComparisonOpen(true);
    }
  };

  const handleCloseComparison = () => {
    setIsComparisonOpen(false);
  };

  const handleChange = (page) => {
    setCurrentPage(page);

    if (page == 2) {
      dispatch(setRowsOfPage({ key: "PageNumber", value: 2 }));
      console.log(page);
    } else {
      dispatch(setRowsOfPage({ key: "PageNumber", value: 1 }));
    }
  };

  const handleSearch = (value) => {
  setText(value);

  dispatch(setRowsOfPage({ key: "RowsOfPage", value: 6 }));
  dispatch(setRowsOfPage({ key: "PageNumber", value: 1 }));
  dispatch(setRowsOfPage({ key: "Query", value }));
  setCurrentPage(1);
};

  return (
    <div className="w-full flex items-center flex-col gap-10">
      <CourseListHeader onChange={handleSearch} />

     <div
  className={`w-full gap-3 max-h-1000 scrollbar-none ${
    view === "grid"
      ? "flex flex-wrap items-center justify-center lg:justify-between"
      : "flex flex-col items-stretch"
  }`}
>
        {showSkeleton
          ? Array.from({ length: 6 }).map((_, index) =>
              view === "grid" ? (
                <CardDefaultSkeleton key={index} />
              ) : (
                <div
                  key={index}
                  className="w-full min-w-0 max-sm:hidden h-[360px] rounded-2xl bg-form-background drop-shadow-xl flex items-center justify-center overflow-hidden [&>div]:!w-full [&>div]:!h-full [&>div]:!mb-0 [&>div]:!justify-center [&>div>div:first-child]:!h-[300px] [&>div>div:first-child]:!min-h-[200px] [&>div>div:first-child]:!min-w-[150px] [&>div>div:first-child]:!max-w-[400px] [&>div>div:first-child>div]:!w-[400px] [&>div>div:first-child>div]:!h-[250px] [&>div>div:first-child>div]:!min-h-[250px] [&>div>div:first-child>div]:!ml-0 [&>div>div:nth-child(2)]:!w-lg [&>div>div:nth-child(2)]:!max-h-73 [&>div>div:nth-child(2)]:!h-auto [&>div>div:nth-child(2)]:!gap-4 [&>div>div:nth-child(2)]:!justify-center"
                >
                  <SliderCardSkeleton />
                </div>
              ),
            )
          : filteredCourses.map((value) =>
              view === "grid" ? (
                <CardDefault
                  key={value.courseId}
                  title={value.title}
                  teacherName={value.teacherName}
                  describe={value.miniDescribe}
                  costPrice={value.cost}
                  capacity={value.capacity}
                  rating={Number(value.courseRate?.avg ?? 0)}
                  teacherId={value.teacherId}
                  courseId={value.courseId}
                  isCompared={selectedCourseIds.includes(value.courseId)}
                  onCompare={handleCompare}
                  compareDisabled={selectedCourseIds.length === 2}
                />
              ) : (
                <CardList
                  key={value.courseId}
                  title={value.title}
                  teacherName={value.teacherName}
                  describe={value.miniDescribe}
                  costPrice={value.cost}
                  capacity={value.capacity}
                  star={value.courseRate?.avg ?? 0}
                  price={value.cost}
                  rating={Number(value.courseRate?.avg ?? 0)}
                  courseId={value.courseId}
                  isCompared={selectedCourseIds.includes(value.courseId)}
                  onCompare={handleCompare}
                  compareDisabled={selectedCourseIds.length === 2}
                />
              ),
            )}
            
      </div>

      
<Pagination
  totalPages={totalPages}
  currentPage={currentPage}
  onPageChange={(page) => {
    handleChange(page);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }}
/>



      {isComparisonOpen && selectedCourseIds.length === 2 && (
        <CourseComparison
          courseIds={selectedCourseIds}
          onClose={handleCloseComparison}
        />
      )}
    </div>
  );
};

export default CourseMain;
