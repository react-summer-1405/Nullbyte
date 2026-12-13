
import { RouterProvider } from "react-router-dom";
import { useSelector } from "react-redux";

import "../assets/style/font.css";
import "../assets/style/index.css";

import Router from "./router/Router";
import { Toaster } from "react-hot-toast";
import LanguageToggle from "../components/language/LanguageToggle";
import ChatBot from "../components/organism/chatBot/chatBot";

import useCourses from "/src/core/hooks/useCourses.js";
import { addCourseToReserved } from "../core/service/Post";

function App() {
  const params = useSelector((state) => state.params);

  const { data, isLoading } = useCourses({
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

  const handleReserveCourse = async (courseId) => {
    return await addCourseToReserved({ courseId });
  };

  return (
    <>
      <LanguageToggle />

      <RouterProvider router={Router} />

      <ChatBot
        courses={courses}
        isCoursesLoading={isLoading}
        onReserveCourse={handleReserveCourse}
      />

      <Toaster />
    </>
  );
}

export default App;
