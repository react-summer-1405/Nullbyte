import { useQuery } from "@tanstack/react-query";
import { getCourses } from "../../service/Get";
import { getCourseDetails } from "../../service/Get";

export default function useSimilarCourses(courseId) {
  return useQuery({
    queryKey: ["similarCourses", courseId],
    queryFn: async () => {
      const currentCourse = await getCourseDetails(courseId);

      const data = await getCourses({
        RowsOfPage: 9,
        PageNumber: 1,
      });

      return data.courseFilterDtos
        .filter(
          (course) =>
            course.courseId !== courseId &&
            course.statusId === currentCourse.statusId
        )
        .slice(0, 6);
    },
    enabled: !!courseId,
    staleTime: 60 * 1000,
  });
}
