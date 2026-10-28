
import { useQuery } from "@tanstack/react-query";
import { getCourseComments } from "../../service/Get";
export default function useCourseComments(courseId) {
  return useQuery({
    queryKey: ["courseComments", courseId],
    queryFn: () => getCourseComments(courseId),
    enabled: !!courseId,
    staleTime: 60 * 1000,
  });
}
