
import { useQuery } from "@tanstack/react-query";
import { getStudentHomeworkList } from "../service/Get";

export default function useStudentHomeworkList() {
  return useQuery({
    queryKey: ["studentHomeworkList"],
    queryFn: getStudentHomeworkList,
    staleTime: 60 * 1000,
  });
}
