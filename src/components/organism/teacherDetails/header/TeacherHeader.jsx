
import TeacherBio from "./biography/TeacherBio";
import TeacherBioCard from "./card/TeacherBioCard";

const TeacherHeader = ({ teacherName, courseCounts, showSkeleton }) => {
  return (
    <div className="flex justify-center max-sm:flex-col max-sm:items-center gap-16">
      <TeacherBioCard
        teacherName={teacherName}
        courseCounts={courseCounts}
        showSkeleton={showSkeleton}
      />

      <TeacherBio showSkeleton={showSkeleton} />
    </div>
  );
};

export default TeacherHeader;
