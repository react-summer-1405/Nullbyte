
import { useQuery } from "@tanstack/react-query";
import { getNews } from "../service/Get";


export default function useNews(page, searchQuery, selectedCategory) {
  return useQuery({
    queryKey: ["news", page, searchQuery, selectedCategory],
    queryFn: () =>
      getNews({
        PageNumber: page,
        RowsOfPage: 12,
        Query: searchQuery || undefined,
        NewsCategoryId: selectedCategory ?? undefined,
      }),
    staleTime: 60 * 1000,
    placeholderData: (previousData) => previousData,
  });
}

