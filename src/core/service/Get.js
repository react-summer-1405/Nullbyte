import apiClient from "./Service";

export const getNews = async (params) => {
  const response = await apiClient.get("/News", {
    params,
  });
<<<<<<< HEAD
  return response.data;
};


export const getCourses = async (params) => {
  const response = await apiClient.get(
    "/Home/GetCoursesWithPagination",
    { params }
  );
  return response.data;
};




export const getTeachers = async () => {
  const response = await apiClient.get("/Home/GetTeachers");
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
  const response = await apiClient.get(
    `/Course/GetCourseCommnets/${courseId}`
  );

  return response.data;
};




export const addCourseLike = async (courseId) => {
  const response = await apiClient.post("/Course/AddCourseLike", null, {
    params: { CourseId: courseId },
  });
=======
>>>>>>> origin/feature/course-detail

  return response.data;
};
export const getTeachers = async () => {
  const response = await apiClient.get("/Home/GetTeachers");
  return response.data;
};
