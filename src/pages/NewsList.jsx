import Header from "../components/organism/header/Header";
import HeroSection from "../components/organism/news list/HeroSection";
import NewsAndFilter from "../components/organism/news list/NewsAndFilter";
import { useEffect } from "react";

export default function Landing() {
   useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return (
    <div className="animate__animated animate__slideInUp bg-landing-background">
        <Header />
        <HeroSection />
        <NewsAndFilter />
    </div>
  );
}