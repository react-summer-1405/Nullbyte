import { useDispatch, useSelector } from "react-redux";
import CourseListHeader from "./HeaderSection/CourseListHeader";
import CardDefault from "./courseCard/CardDefault";
import CardList from "./courseCard/CardList";
import { useState } from "react";
import { useCourses } from "../hooks/Usecourses";
import { setRowsOfPage } from "../../../../store/courses/CoursesStateManagment";
import SliderCardSkeleton from "../../../../molecule/courseCards/SliderCardSkeleton";
import CardDefaultSkeleton from "./courseCard/CardDefaultSkeleton";
import Pagination from "../../../../molecule/Pagination/Pagination";
const CourseMain = () => {
  const dispatch = useDispatch();
  const view = useSelector((state) => state.view.view);
  const [text, setText] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const params = useSelector((state) => state.params);
  const { data, isLoading, isFetching } = useCourses(params);
  const showSkeleton = isLoading || isFetching;
  const courses = data?.courseFilterDtos ?? [];

  const filteredCourses = courses.filter((course) =>
    (course.title ?? "").toLowerCase().includes(text.toLowerCase()),
  );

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
    dispatch(setRowsOfPage({ key: "RowsOfPage", value: "5" }));
    setText(value);
    dispatch(setRowsOfPage({ key: "Query", value }));
  };

  return (
    <div className="w-full flex items-center flex-col gap-10  ">
      <CourseListHeader onChange={handleSearch} />

      <div className=" flex   flex-wrap items-center lg:justify-between justify-center gap-3 w-full   max-h-1000  scrollbar-none ">
        {showSkeleton
          ? Array.from({ length: 6 }).map((_, index) =>
              view === "grid" ? (
                <CardDefaultSkeleton key={index} />
              ) : (
                <div
                  key={index}
                  className="border 
            max-w-240 max-sm:hidden
             h-[320px] 
            rounded-2xl bg-form-background drop-shadow-xl
            flex items-center justify-center overflow-hidden
            [&>div]:!w-full
            [&>div]:!h-full
            [&>div]:!mb-0
            [&>div]:!justify-center
            [&>div>div:first-child]:!h-[300px]
            [&>div>div:first-child]:!min-h-[200px]
            [&>div>div:first-child]:!min-w-[150px]
            [&>div>div:first-child]:!max-w-[400px]
            [&>div>div:first-child>div]:!w-[400px]
            [&>div>div:first-child>div]:!h-[250px]
            [&>div>div:first-child>div]:!min-h-[250px]
            [&>div>div:first-child>div]:!ml-0
            [&>div>div:nth-child(2)]:!w-lg
            [&>div>div:nth-child(2)]:!max-h-73
            [&>div>div:nth-child(2)]:!h-auto
            [&>div>div:nth-child(2)]:!gap-4
            [&>div>div:nth-child(2)]:!justify-center
          "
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
                />
              ),
            )}
      </div>
      <Pagination
        totalPages={2}
        currentPage={currentPage}
        onPageChange={(page) => {
          handleChange(page);
          window.scrollTo({
            top: 0,
            behavior: "smooth",
          });
        }}
      />
    </div>
  );
};

export default CourseMain;
