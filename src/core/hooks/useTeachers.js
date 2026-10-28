import { useQuery } from "@tanstack/react-query";
import { getTeachers } from "../service/Get";

export default function useTeachers() {
  return useQuery({
    queryKey: ["teachers"],
    queryFn: getTeachers,
    staleTime: 60 * 1000,
  });
}