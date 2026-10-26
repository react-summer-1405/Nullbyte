import CoursesListContent from "../../components/organism/courses/content/CoursesListContent";
import MainSub from "../../components/organism/courses/mainSub/MainSub";
import Footer from "../../components/organism/footer/Footer";
import Header from "../../components/organism/header/Header";

const CoursesList = () => {
  return (
    <div className="bg-landing-background  flex  content-center flex-col  relative  ">
      <Header />
      <div className="flex flex-col items-center">
        <MainSub />
        <CoursesListContent />
      </div>

      <Footer />
    </div>
  );
};

export default CoursesList;
