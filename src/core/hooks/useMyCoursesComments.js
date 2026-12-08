
import { useQuery } from "@tanstack/react-query";
import { getMyCoursesComments } from "../../core/service/Get";

export default function useMyCoursesComments() {
  return useQuery({
    queryKey: ["myCoursesComments"],
    queryFn: getMyCoursesComments,
    staleTime: 60 * 1000,
  });
}
