import { useParams } from "react-router-dom";
import TeacherHeader from "../../components/organism/teacherDetails/header/TeacherHeader";
import TeacherContent from "../../components/organism/teacherDetails/teacherDetailContent/TeacherContent";
import { useTeacherDetails } from "../../core/hooks/useTeacherDetails";

const TeacherDetails = () => {
  const { teacherId } = useParams();

  console.log(teacherId);
  const { data } = useTeacherDetails(String(teacherId));
  const result = data?.data ?? [];
  const courses = result?.courses ?? [];
  console.log(result);
  return (
    <div className="flex flex-col gap-14 my-12 animate__animated animate__fadeInUp">
      <TeacherHeader
        teacherName={result.fullName}
        courseCounts={courses.length}
      />
      <TeacherContent teacherName={result.fullName} courses={courses} />
    </div>
  );
};

export default TeacherDetails;
