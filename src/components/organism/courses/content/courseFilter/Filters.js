import { useCourses } from "../hooks/Usecourses";

const { data } = useCourses;
const teachers = data?.courseFilterDtos.teacherName ?? [];
export const TeachersFilter = (text) => {
  teachers.filter((value) => {
    (value ?? "").includes(text);
  });
};
