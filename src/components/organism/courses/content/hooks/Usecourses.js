import { useQuery } from "@tanstack/react-query";
import { getCourses } from "../../../../../core/service/courseList/CourseList";
import {
  getCourseLevel,
  getCourseType,
  getTeachers,
  getUserCourse,
  getUserCourseReserved,
  getUserFavoriteCourse,
  getUserFavoriteNews,
} from "../../../../../core/service/Get";

export const useCourses = (params) => {
  return useQuery({
    queryKey: ["course", params],
    queryFn: () => getCourses(params),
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

export const useCourseLevel = () => {
  return useQuery({
    queryKey: ["courseLevel"],
    queryFn: getCourseLevel,
    gcTime: 1000 * 60 * 30,
    staleTime: 1000 * 60 * 5,
  });
};

export const useCourseType = () => {
  return useQuery({
    queryKey: ["courseType"],
    queryFn: getCourseType,
    gcTime: 1000 * 60 * 30,
    staleTime: 1000 * 60 * 5,
  });
};

export const useUserCourse = (params) => {
  return useQuery({
    queryKey: ["userCourse", params],
    queryFn: () => getUserCourse(params),
  });
};

export const useUserCourseReserved = () => {
  return useQuery({
    queryKey: ["courseReserved"],
    queryFn: getUserCourseReserved,
  });
};
export const useUserFavoriteCourses = () => {
  return useQuery({
    queryKey: ["favoriteCourses"],
    queryFn: getUserFavoriteCourse,
  });
};
export const useUserFavoriteNews = () => {
  return useQuery({
    queryKey: ["favoriteNews"],
    queryFn: getUserFavoriteNews,
  });
};
