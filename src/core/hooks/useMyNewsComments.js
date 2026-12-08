import { useQuery } from "@tanstack/react-query";
import { getMyNewsComments } from "../../core/service/Get";

export default function useMyNewsComments() {
  return useQuery({
    queryKey: ["myNewsComments"],
    queryFn: getMyNewsComments,
    staleTime: 60 * 1000,
  });
}