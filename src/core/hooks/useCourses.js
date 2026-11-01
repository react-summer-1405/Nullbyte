import { useQuery } from "@tanstack/react-query";
import { getCourses } from "../service/Get";

export default function useCourses(params) {
  return useQuery({
    queryKey: ["courses", params],
    queryFn: () =>
      getCourses({
        RowsOfPage: 9,
        PageNumber: 1,
        ...params,
      }),
    staleTime: 60 * 1000,
  });
}
