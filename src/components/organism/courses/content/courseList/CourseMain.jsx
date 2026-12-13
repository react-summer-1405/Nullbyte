
import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import CourseListHeader from "./HeaderSection/CourseListHeader";
import CardDefault from "./courseCard/CardDefault";
import CardList from "./courseCard/CardList";
import CourseComparison from "./courseComparison/CourseComparison";
import AICourseFinder from "./AICourseFinder";

import { useCourses } from "../hooks/Usecourses";
import { setRowsOfPage } from "../../../../store/courses/CoursesStateManagment";

import SliderCardSkeleton from "../../../../molecule/courseCards/SliderCardSkeleton";
import CardDefaultSkeleton from "./courseCard/CardDefaultSkeleton";
import Pagination from "../../../../molecule/Pagination/Pagination";

const CourseMain = ({ isAIFinderOpen, onCloseAIFinder }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const view = useSelector((state) => state.view.view);
  const params = useSelector((state) => state.params);

  const [text, setText] = useState("");
  const [currentPage, setCurrentPage] = useState(
    Number(params.PageNumber) || 1,
  );

  const [selectedCourseIds, setSelectedCourseIds] = useState([]);
  const [isComparisonOpen, setIsComparisonOpen] = useState(false);

  const { data, isLoading, isFetching } = useCourses(params);

  const {
    data: allCoursesData,
    isLoading: isAllCoursesLoading,
  } = useCourses({
    ...params,
    RowsOfPage: 111,
    PageNumber: 1,
    Query: null,
    CostDown: null,
    CostUp: null,
    CourseTypeId: null,
    EndDate: null,
    ListTech: null,
    StartDate: null,
    TeacheId: null,
    TechCount: null,
    courseLevelId: null,
  });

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

  useEffect(() => {
    setCurrentPage(Number(params.PageNumber) || 1);
  }, [params.PageNumber]);

  const handleSearch = (value) => {
    setText(value);

    setCurrentPage(1);

    dispatch(
      setRowsOfPage({
        key: "PageNumber",
        value: 1,
      }),
    );

    dispatch(
      setRowsOfPage({
        key: "Query",
        value,
      }),
    );
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);

    dispatch(
      setRowsOfPage({
        key: "PageNumber",
        value: page,
      }),
    );
  };

    setSelectedCourseIds(updatedCourses);
    if (updatedCourses.length === 2) {
      setIsComparisonOpen(true);
    }
  };

  const handleCloseComparison = () => {
    setIsComparisonOpen(false);
    setSelectedCourseIds([]);
  };

  const handleCourseClick = (courseId) => {
    navigate(`/course/${courseId}`);
  };

  const renderSkeletons = () => {
    if (view === "list") {
      return (
        <div className="flex flex-col gap-4">
          {Array.from({ length: 5 }).map((_, index) => (
            <SliderCardSkeleton key={index} />
          ))}
        </div>
      );
    }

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
                  key={course.courseId}
                  title={course.title}
                  describe={course.miniDescribe}
                  teacherName={course.teacherName}
                  price={course.cost}
                  costPrice={course.cost}
                  capacity={course.capacity}
                  rating={course.courseRate?.avg}
                  star={course.courseRate?.avg}
                  courseId={course.courseId}
                  onClick={() => handleCourseClick(course.courseId)}
                  isCompared={isCompared}
                  onCompare={() => handleCompare(course.courseId)}
                  compareDisabled={
                    selectedCourseIds.length >= 2 && !isCompared
                  }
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


      {!showSkeleton && filteredCourses.length > 0 && (
        <div className="mt-8 flex justify-center">
          <Pagination
            totalPages={totalPages}
            currentPage={currentPage}
            onPageChange={handlePageChange}
          />
        </div>
      )}

      {isComparisonOpen && selectedCourses.length === 2 && (
        <CourseComparison
          firstCourse={selectedCourses[0]}
          secondCourse={selectedCourses[1]}
          onClose={handleCloseComparison}
        />
      )}

      <AICourseFinder
        isOpen={isAIFinderOpen}
        onClose={onCloseAIFinder}
        courses={allCourses}
        isLoading={isAllCoursesLoading}
      />
    </div>
  );
};

export default CourseMain;
