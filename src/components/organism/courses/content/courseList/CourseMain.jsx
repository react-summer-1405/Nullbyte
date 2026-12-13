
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
  const allCourses = allCoursesData?.courseFilterDtos ?? [];
console.log("SAMPLE COURSE:", allCourses[0]);
  const showSkeleton = isLoading || isFetching;

  const filteredCourses = useMemo(() => {
    return courses.filter((course) =>
      (course.title ?? "")
        .toLowerCase()
        .includes(text.toLowerCase()),
    );
  }, [courses, text]);

  const selectedCourses = useMemo(() => {
    return selectedCourseIds
      .map((id) =>
        courses.find((course) => course.courseId === id),
      )
      .filter(Boolean);
  }, [courses, selectedCourseIds]);

  const totalPages = Math.max(
    1,
    Math.ceil(
      Number(data?.totalCount ?? 0) /
        Number(params.RowsOfPage || 5),
    ),
  );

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

  const handleCompare = (courseId) => {
    setSelectedCourseIds((previous) => {
      const alreadySelected = previous.includes(courseId);

      if (alreadySelected) {
        return previous.filter((id) => id !== courseId);
      }

      if (previous.length >= 2) {
        return previous;
      }

      const updated = [...previous, courseId];

      if (updated.length === 2) {
        setIsComparisonOpen(true);
      }

      return updated;
    });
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

    return (
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <CardDefaultSkeleton key={index} />
        ))}
      </div>
    );
  };

  return (
    <div className="w-full min-w-0">
      <CourseListHeader
        onChange={handleSearch}
        isLoading={showSkeleton}
      />

      <div className="mt-5">
        {showSkeleton ? (
          renderSkeletons()
        ) : filteredCourses.length === 0 ? (
          <div className="flex min-h-[250px] flex-col items-center justify-center rounded-2xl border border-neutral-stroke bg-background-carts px-5 text-center">
            <h3 className="text-base font-bold text-text">
              دوره‌ای پیدا نشد
            </h3>

            <p className="mt-2 text-sm leading-7 text-text-neutral">
              برای عبارت جست‌وجوشده دوره‌ای وجود ندارد.
            </p>
          </div>
        ) : view === "list" ? (
          <div className="flex flex-col gap-4">
            {filteredCourses.map((course) => {
              const isCompared = selectedCourseIds.includes(
                course.courseId,
              );

              return (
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
              );
            })}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {filteredCourses.map((course) => {
              const isCompared = selectedCourseIds.includes(
                course.courseId,
              );

              return (
                <CardDefault
                  key={course.courseId}
                  title={course.title}
                  describe={course.miniDescribe}
                  costPrice={course.cost}
                  teacherName={course.teacherName}
                  capacity={course.capacity}
                  rating={course.courseRate?.avg}
                  courseId={course.courseId}
                  teacherId={course.teacherId}
                  isCompared={isCompared}
                  onCompare={() => handleCompare(course.courseId)}
                  compareDisabled={
                    selectedCourseIds.length >= 2 && !isCompared
                  }
                />
              );
            })}
          </div>
        )}
      </div>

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
