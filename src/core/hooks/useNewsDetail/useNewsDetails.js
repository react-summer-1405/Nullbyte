
import { useQuery } from "@tanstack/react-query";
import { getNewsDetails } from "../../service/Get";

export default function useNewsDetails(newsId) {
  return useQuery({
    queryKey: ["newsDetails", newsId],
    queryFn: () => getNewsDetails(newsId),
    enabled: !!newsId,
    staleTime: 60 * 1000,
  });
}
