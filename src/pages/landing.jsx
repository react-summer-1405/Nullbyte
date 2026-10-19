import HeroSection from "../components/organism/landing/hero/HeroSection";
import NewCoursesSection from "../components/organism/landing/NewCourses/NewCoursesSection";
import TeachersSection from "../components/organism/landing/Teachers/TeachersSection";
import Description from "../components/organism/landing/description/DescriptionSection";
import YourRoadmap from "../components/organism/landing/yourRoadmap/YourRoadmap";
import TopCoursesSection from "../components/organism/landing/TopCourses/TopCoursesSection";
import PopularCat from "../components/organism/landing/popularCat/PopularCat";
import LastedNewsSection from "../components/organism/landing/latestNews/LastedNewsSection";
import CommentsSection from "../components/organism/landing/Comments/CommentsSection";
import Header from "../components/organism/header/Header";
import Footer from "../components/organism/footer/Footer";

export default function Landing() {
  return (
    <div className="bg-landing-background">
      <Header />
      <HeroSection />
      <NewCoursesSection />
      <TeachersSection />
      <Description />
      <YourRoadmap />
      <TopCoursesSection />
      <PopularCat />
      <LastedNewsSection />
      <CommentsSection />
      <Footer />
    </div>
  );
}
