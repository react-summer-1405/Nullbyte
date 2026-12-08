import apiClient from "./Service";

export const DeleteUserCourseReserved = async (value) => {
  console.log("Data sent:", value);

  const response = await apiClient.delete(`/CourseReserve`, { data: value });
  return response;
};
export const deleteCourseComment = async (commentId) => {
  const response = await apiClient.delete(
    "/Course/DeleteCourseComment",
    {
      params: {
        CourseCommandId: commentId,
      },
    }
  );

  return response.data;
};

export const removeAccount = async (id) => {
  const response = await apiClient.patch(
    `/v2/multiAccount/removeAccount/${id}`
  );

  if (response.data?.success && response.data?.token) {
    localStorage.setItem(
      "token",
      JSON.stringify(response.data.token)
    );
  }

  return response.data;
};