import { useQuery } from "@tanstack/react-query";
import { getCourses } from "../../../../../core/service/courseList/CourseList";
import { getTeachers } from "../../../../../core/service/Get";

export const useCourses = () => {
  return useQuery({
    queryKey: ["course"],
    queryFn: () => getCourses({ PageNumber: 1, RowsOfPage: 10 }),
    gcTime: 1000 * 60 * 30,
    staleTime: 1000 * 60 * 5,
  });
};

export const useTeachers = () => {
  return useQuery({
    queryKey: ["teachers"],
    queryFn: getTeachers,
    gcTime: 1000 * 60 * 30,
    staleTime: 1000 * 60 * 5,
  });
};
