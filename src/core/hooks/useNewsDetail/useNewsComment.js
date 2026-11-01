import { useQuery } from "@tanstack/react-query";
import { getNewsComments } from "../../service/Get";

export default function useNewsComments(newsId) {
  return useQuery({
    queryKey: ["newsComments", newsId],
    queryFn: () => getNewsComments(newsId),
    enabled: !!newsId,
    staleTime: 60 * 1000,
  });
}