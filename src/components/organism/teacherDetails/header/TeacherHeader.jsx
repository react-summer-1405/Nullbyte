import TeacherBio from "./biography/TeacherBio";
import TeacherBioCard from "./card/TeacherBioCard";

const TeacherHeader = ({ teacherName, courseCounts }) => {
  return (
    <div className="flex justify-center max-sm:flex-col max-sm:items-center gap-16">
      <TeacherBioCard teacherName={teacherName} courseCounts={courseCounts} />
      <TeacherBio />
    </div>
  );
};

export default TeacherHeader;
