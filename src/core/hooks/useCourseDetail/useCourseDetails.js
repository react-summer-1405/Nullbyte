
import { useQuery } from "@tanstack/react-query";
import { getCourseDetails } from "../../service/Get";

export default function useCourseDetails(courseId) {
  return useQuery({
    queryKey: ["courseDetails", courseId],
    queryFn: () => getCourseDetails(courseId),
    enabled: !!courseId,
    staleTime: 60 * 1000,
  });
}
