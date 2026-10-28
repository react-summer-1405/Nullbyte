
import { useQuery } from "@tanstack/react-query";
import { getCourses } from "../service/Get";

export default function useCourses() {
  return useQuery({
    queryKey: ["courses"],
    queryFn: () =>
      getCourses({
        RowsOfPage: 9,
        PageNumber: 1,
      }),
    staleTime: 60 * 1000,
  });
}
