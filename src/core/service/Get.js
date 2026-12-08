import apiClient from "./Service";
export const getNews = async (params) => {
  const response = await apiClient.get("/News", {
    params,
  });

  return response.data;
};

export const getNewsDetails = async (newsId) => {
  const response = await apiClient.get(`/News/${newsId}`);
  console.log("getNewsDetails called:", newsId);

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

export const getUserDetails = async () => {
  const response = await apiClient.get("/SharePanel/GetProfileInfo");
  return response.data;
};

export const updateUserDetails = async (userData) => {
  const formData = new FormData();

  formData.append("FName", userData.fName);
  formData.append("LName", userData.lName);
  formData.append("UserAbout", userData.userAbout);
  formData.append("LinkdinProfile", userData.linkdinProfile);
  formData.append("TelegramLink", userData.telegramLink);
  formData.append("HomeAdderess", userData.homeAdderess);
  formData.append("NationalCode", userData.nationalCode);
  formData.append("Gender", userData.gender);
  formData.append("BirthDay", userData.birthDay);

  formData.append("ReceiveMessageEvent", true);
  formData.append("Latitude", 10);
  formData.append("Longitude", 20);

  const response = await apiClient.put(
    "/SharePanel/UpdateProfileInfo",
    formData,
  );

  return response.data;
};

export const uploadProfileImage = async (file) => {
  const formData = new FormData();

  formData.append("formFile", file);

  const response = await apiClient.post(
    "/SharePanel/AddProfileImage",
    formData,
  );

  return response.data;
};

export const selectProfileImage = async (imageId) => {
  const formData = new FormData();

  formData.append("ImageId", imageId);

  const response = await apiClient.post(
    "/SharePanel/SelectProfileImage",
    formData,
  );

  return response.data;
};

export const deleteProfileImage = async (imageId) => {
  const formData = new FormData();

  formData.append("DeleteEntityId", imageId);

  const response = await apiClient.delete("/SharePanel/DeleteProfileImage", {
    data: formData,
  });

  return response.data;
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

export const getUserCourseReserved = async (value) => {
  const response = await apiClient.get(
    "/SharePanel/GetMyCoursesReserve",
    value,
  );
  return response.data;
};
export const getUserFavoriteCourse = async () => {
  const response = await apiClient.get("/SharePanel/GetMyFavoriteCourses");
  return response.data;
};
export const getUserFavoriteNews = async () => {
  const response = await apiClient.get("/SharePanel/GetMyFavoriteNews");
  return response.data;
};
export const getUserPaylist = async (values) => {
  const response = apiClient.get("/CoursePayment/StudentUserPayList", values);
  return response.data;
};



export const getMyCoursesComments = async () => {
  const response = await apiClient.get(
    "/SharePanel/GetMyCoursesComments"
  );

  return response.data;
};

export const getMyNewsComments = async () => {
  const response = await apiClient.get(
    "/SharePanel/GetMyNewsComments"
  );

  return response.data;
};


export const getMyAccounts = async () => {
  const response = await apiClient.get("/v2/multiAccount/myAccounts");

  return response.data;
};



export const getStudentHomeworkList = async () => {
  const response = await apiClient.get(
    "/Session/StudentHomeworkList"
  );

  return response.data;
};

