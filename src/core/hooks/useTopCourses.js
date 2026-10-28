import { useQuery } from "@tanstack/react-query";
import { getTopCourses } from "../service/Get";

export default function useTopCourses() {
  return useQuery({
    queryKey: ["topCourses"],
    queryFn: getTopCourses,
    staleTime: 60 * 1000,
  });
}