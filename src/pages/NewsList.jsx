import Header from "../components/organism/header/Header";
import HeroSection from "../components/organism/news list/HeroSection";
import NewsAndFilter from "../components/organism/news list/NewsAndFilter";

export default function Landing() {
  return (
    <div className="bg-landing-background">
        <Header />
        <HeroSection />
        <NewsAndFilter />
    </div>
  );
}