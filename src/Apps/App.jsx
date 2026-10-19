import HeroSection from "../components/organism/landing/hero/HeroSection";
import "../assets/style/font.css";
import "../assets/style/index.css";
import { Routes, Route } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";

import NewCoursesSection from "../components/organism/landing/NewCourses/NewCoursesSection";
import TeachersSection from "../components/organism/landing/Teachers/TeachersSection";
import LastedNewsSection from "../components/organism/landing/latestNews/LastedNewsSection";
import TopCoursesSection from "../components/organism/landing/TopCourses/TopCoursesSection";
import YourRoadmap from "../components/organism/landing/yourRoadmap/YourRoadmap";
import Description from "../components/organism/landing/description/DescriptionSection";
import PopularCat from "../components/organism/landing/popularCat/PopularCat";
import CommentsSection from "../components/organism/landing/Comments/CommentsSection";
function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route
          path="/"
          element={
            <>
              <HeroSection />
              <NewCoursesSection />
              <TeachersSection />
              <Description />  
              <YourRoadmap />
              <TopCoursesSection /> 
              <PopularCat />  
              <LastedNewsSection />
              <CommentsSection/>
            </>
          }
        />
      </Route>
    </Routes>
  );
}

export default App;
