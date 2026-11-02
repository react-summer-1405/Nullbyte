import apiClient from "./Service";

export const DeleteUserCourseReserved = async (value) => {
  console.log("Data sent:", value);

  const response = await apiClient.delete(`/CourseReserve`, { data: value });
  return response;
};
