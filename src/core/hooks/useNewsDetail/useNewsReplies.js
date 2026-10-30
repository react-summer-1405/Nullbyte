import { useQuery } from "@tanstack/react-query";
import { getNewsReplies } from "../../service/Get";

export default function useNewsReplies(newsId) {
  return useQuery({
    queryKey: ["newsReplies", newsId],
    queryFn: () => getNewsReplies(newsId),
    enabled: !!newsId,
    staleTime: 60 * 1000,
  });
}