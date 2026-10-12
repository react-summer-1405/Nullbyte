import HeroSection from "../components/organism/landing/hero/HeroSection";
import "../assets/style/font.css";
import "../assets/style/index.css";
import Header from "../components/organism/header/Header";
import Footer from "../components/organism/footer/Footer";

import NewCoursesSection from "../components/organism/landing/NewCourses/NewCoursesSection";
import TeachersSection from "../components/organism/landing/Teachers/TeachersSection";

function App() {
  return (
    <div>
      <Header />
      <HeroSection />

      <NewCoursesSection />
      <TeachersSection />
      <Footer />
    </div>
  );
}

export default App;
