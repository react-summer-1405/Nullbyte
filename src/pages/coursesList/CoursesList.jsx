import CoursesListContent from "../../components/organism/courses/content/CoursesListContent";
import MainSub from "../../components/organism/courses/mainSub/MainSub";
import Footer from "../../components/organism/footer/Footer";
import Header from "../../components/organism/header/Header";

const CoursesList = () => {
  return (
    <div className="bg-landing-background  flex  flex-col relative  ">
      <Header />
      <MainSub />
      <CoursesListContent />
      <Footer />
    </div>
  );
};

export default CoursesList;
