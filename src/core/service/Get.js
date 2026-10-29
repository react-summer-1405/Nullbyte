import apiClient from "./Service";
export const getNews = async (params) => {
  const response = await apiClient.get("/News", {
    params,
  });

  return response.data;
};
export const getTeachers = async () => {
  const response = await apiClient.get("/Home/GetTeachers");
  return response.data;
};

export const getNewsCategories = async () => {
  const response = await apiClient.get("/News/GetListNewsCategory");
  return response.data;
};
