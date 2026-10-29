import useTeachers from "../../../core/hooks/useTeachers";
import TeacherCard from "./content/teacherCard/TeacherCard";
import MainSub from "./mainSub/MainSub";
import Sub from "./sub/Sub";

const TeachersListContent = () => {
  const { data } = useTeachers();
  const teachers = data ?? [];
  console.log(teachers);
  return (
    <div className="flex  animate__animated animate__slideInUp gap-12 items-center flex-col">
      <MainSub />
      <Sub />
      <div className="flex flex-row flex-wrap gap-0.5 max-sm:flex-col">
        {teachers.map((value) => {
          return (
            <TeacherCard
              name={value.fullName}
              courseCount={value.courseCounts}
              category={"طراح وب سایت"}
            />
          );
        })}
      </div>
    </div>
  );
};

export default TeachersListContent;
