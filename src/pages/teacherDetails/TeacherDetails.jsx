import { useParams } from "react-router-dom";
import TeacherHeader from "../../components/organism/teacherDetails/header/TeacherHeader";
import TeacherContent from "../../components/organism/teacherDetails/teacherDetailContent/TeacherContent";
import { useTeacherDetails } from "../../core/hooks/useTeacherDetails";

const TeacherDetails = () => {
  const { teacherId } = useParams();

  console.log(teacherId);
  const { data, isLoading, isFetching } = useTeacherDetails(String(teacherId));

  const showSkeleton = isLoading || isFetching;


  const result = data?.data ?? {};
  console.log(result);
  const courses = result?.courses ?? [];

  return (
    <div className="flex flex-col gap-14 my-12 animate__animated animate__fadeInUp">
      <TeacherHeader
        teacherName={result.fullName}
        courseCounts={courses.length}
        showSkeleton={showSkeleton}
      />

      <TeacherContent
        teacherName={result.fullName}
        courses={courses}
        showSkeleton={showSkeleton}
      />
    </div>
  );
};

export default TeacherDetails;

