import CoursesListContent from "../../components/organism/courses/content/CoursesListContent";
import MainSub from "../../components/organism/courses/mainSub/MainSub";
import Footer from "../../components/organism/footer/Footer";
import Header from "../../components/organism/header/Header";
import HeroSection from "../../components/organism/news list/HeroSection";

const CoursesList = () => {
  return (
    <div className="bg-landing-background  flex   flex-col  relative  ">
      <Header />
      <div className="flex animate__animated animate__slideInUp flex-col items-center">
         <HeroSection />
        <CoursesListContent />
      </div>

      <Footer />
    </div>
  );
};

export default CoursesList;
