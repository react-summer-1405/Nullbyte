
import { useQuery } from "@tanstack/react-query";
import { getCourseReplies } from "../../service/Get";

export default function useCourseReplies(courseId, commentId) {
  return useQuery({
    queryKey: ["courseReplies", courseId, commentId],
    queryFn: () => getCourseReplies(courseId, commentId),
    enabled: !!courseId && !!commentId,
    staleTime: 60 * 1000,
  });
}
