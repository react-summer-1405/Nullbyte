import CoursesListContent from "../../components/organism/courses/content/CoursesListContent";
// import MainSub from "../../components/organism/courses/mainSub/MainSub";
// import Footer from "../../components/organism/footer/Footer";
// import Header from "../../components/organism/header/Header";
import HeroSection from "../../components/organism/news list/HeroSection";

const CoursesList = () => {
  return (
    <div>
      <div className="flex animate__animated animate__slideInUp  justify-between  flex-col ">
        <HeroSection />
        <CoursesListContent />
      </div>
    </div>
  );
};

export default CoursesList;
