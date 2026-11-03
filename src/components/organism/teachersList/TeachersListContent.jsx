import { useNavigate } from "react-router-dom";
import useTeachers from "../../../core/hooks/useTeachers";
import TeacherCard from "./content/teacherCard/TeacherCard";
import MainSub from "./mainSub/MainSub";
import Sub from "./sub/Sub";
import TeacherCardSkeleton from "./content/teacherCard/TeacherCardSkeleton";

const TeachersListContent = () => {
  const { data, isLoading, isFetching } = useTeachers();
  const navigate = useNavigate();
  const teachers = data ?? [];
  const showSkeleton = isLoading || isFetching;
  console.log(teachers);
  return (
    <div className="flex  animate__animated animate__slideInUp gap-12 items-center flex-col">
      <MainSub />
      <Sub />
      <div className="flex flex-row flex-wrap gap-0.5 max-sm:flex-col">
        {showSkeleton
          ? (teachers.length > 0 ? teachers : Array(4).fill(null)).map(
              (_, index) => <TeacherCardSkeleton key={index} />,
            )
          : teachers.map((value, index) => (
              <TeacherCard
                key={value.teacherId ?? index}
                onClick={() => {
                  navigate(`/teacherDetails/${value.teacherId}`);
                }}
                name={value.fullName}
                courseCount={value.courseCounts}
                category="طراح وب سایت"
              />
            ))}
      </div>
    </div>
  );
};

export default TeachersListContent;
