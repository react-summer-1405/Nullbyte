import apiClient from "./Service";

export const getNews = async (params) => {
  const response = await apiClient.get("/News", {
    params,
  });

  return response.data;
};