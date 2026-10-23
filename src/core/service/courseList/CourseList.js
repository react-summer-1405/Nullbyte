import apiClient from "../Service";

export const getCourses = async (params) => {
  const response = await apiClient.get("/Home/GetCoursesWithPagination", {
    params,
  });
  return response.data;
};
