import apiClient from "./Service";
export const getNews = async (params) => {
  const response = await apiClient.get("/News", {
    params,
  });

  return response.data;
};

export const getNewsDetails = async (newsId) => {
  const response = await apiClient.get(`/News/${newsId}`);

  return response.data;
};

export const getNewsComments = async (newsId) => {
  const response = await apiClient.get("/News/GetNewsComments", {
    params: {
      NewsId: newsId,
    },
  });

  return response.data;
};

export const getNewsReplies = async (newsId) => {
  const response = await apiClient.get("/News/GetRepliesComments", {
    params: { NewsId: newsId },
  });

  return response.data;
};

export const getCourses = async (params) => {
  const response = await apiClient.get("/Home/GetCoursesWithPagination", {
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
export const getTopCourses = async () => {
  const response = await apiClient.get("/Home/GetCoursesTop");

  return response.data;
};

export const getTechnologies = async () => {
  const response = await apiClient.get("/Home/GetTechnologies");

  return response.data;
};

export const getCourseDetails = async (courseId) => {
  const response = await apiClient.get("/Home/GetCourseDetails", {
    params: {
      CourseId: courseId,
    },
  });

  return response.data;
};

export const getCourseComments = async (courseId) => {
  const response = await apiClient.get(`/Course/GetCourseCommnets/${courseId}`);

  return response.data;
};

export const getCourseReplies = async (courseId, commentId) => {
  const response = await apiClient.get(
    `/Course/GetCourseReplyCommnets/${courseId}/${commentId}`,
  );

  return response.data;
};

export const getCourseLevel = async (values) => {
  const response = await apiClient.get(
    "/CourseLevel/GetAllCourseLevel",
    values,
  );
  return response;
};

export const getCourseType = async (values) => {
  const response = await apiClient.get("/CourseType/GetCourseTypes", values);
  return response;
};

export const getteacherDetails = async (values) => {
  const response = await apiClient.get("/Home/GetTeacherDetails", {
    params: { TeacherId: values },
  });
  return response;
};
export const getUserInfo = async (values) => {
  const response = await apiClient.get("/SharePanel/GetProfileInfo", values);
  return response.data;
};
export const getUserCourse = async (value) => {
  const response = await apiClient.get("/SharePanel/GetMyCourses", {
    params: value,
  });
  return response.data;
};
