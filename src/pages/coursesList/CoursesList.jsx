
import { useState } from "react";

import CoursesListContent from "../../components/organism/courses/content/CoursesListContent";
import HeroSection from "../../components/organism/news list/HeroSection";

const CoursesList = () => {
  const [isAIFinderOpen, setIsAIFinderOpen] = useState(false);

  const handleOpenAIFinder = () => {
    setIsAIFinderOpen(true);
  };

  const handleCloseAIFinder = () => {
    setIsAIFinderOpen(false);
  };

  return (
    <div>
      <div className="flex animate__animated animate__slideInUp justify-between flex-col">
        <HeroSection
          showButton={true}
          onOpenAIFinder={handleOpenAIFinder}
        />

        <CoursesListContent
          isAIFinderOpen={isAIFinderOpen}
          onCloseAIFinder={handleCloseAIFinder}
        />
      </div>
    </div>
  );
};

export default CoursesList;
