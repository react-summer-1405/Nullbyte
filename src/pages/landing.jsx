import HeroSection from "../components/organism/landing/hero/HeroSection";

export default function Landing() {
  return (
    <div>
      <HeroSection />
    </div>
  );
}
import NewCoursesSection from "../components/organism/landing/NewCourses/NewCoursesSection";
import TeachersSection from "../components/organism/landing/Teachers/TeachersSection";
import Description from "../components/organism/landing/description/DescriptionSection";
import YourRoadmap from "../components/organism/landing/yourRoadmap/YourRoadmap";
import TopCoursesSection from "../components/organism/landing/TopCourses/TopCoursesSection";
import PopularCat from "../components/organism/landing/popularCat/PopularCat";
import LastedNewsSection from "../components/organism/landing/latestNews/LastedNewsSection";
import CommentsSection from "../components/organism/landing/Comments/CommentsSection";

export default function Landing() {
  return (
    <>
      <HeroSection />
      <NewCoursesSection />
      <TeachersSection />
      <Description />
      <YourRoadmap />
      <TopCoursesSection />
      <PopularCat />
      <LastedNewsSection />
      <CommentsSection />
    </>
  );
}
