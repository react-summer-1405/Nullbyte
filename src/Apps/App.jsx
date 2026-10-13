import HeroSection from "../components/organism/landing/hero/HeroSection";
import "../assets/style/font.css";
import "../assets/style/index.css";
import { Routes, Route } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";

import NewCoursesSection from "../components/organism/landing/NewCourses/NewCoursesSection";
import TeachersSection from "../components/organism/landing/Teachers/TeachersSection";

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
            </>
          }
        />
      </Route>
    </Routes>
  );
}

export default App;
