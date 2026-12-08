import apiClient from "./Service";

export const loginVerify = async (values) => {
  const response = await apiClient.post("/Sign/Login", values);
  const token = response.data?.token;

  if (
    typeof token !== "string" ||
    !token.trim() ||
    token === "undefined" ||
    token === "null"
  ) {
    const error = new Error("ورود انجام نشد. دوباره تلاش کن.");
    error.response = response;
    throw error;
  }

  localStorage.setItem("token", JSON.stringify(token));

  return response;
};

export const gmailVerify = async (values) => {
  const response = await apiClient.post("/Sign/SendVerifyMessage", values);
  return response;
};
export const verifyCode = async (values) => {
  const response = await apiClient.post("/Sign/VerifyMessage", values);
  return response;
};
export const registerNewMember = async (values) => {
  const response = await apiClient.post("/Sign/Register", values);
  return response;
};
export const forgetPassword = async (values) => {
  const response = await apiClient.post("/Sign/ForgetPassword", values);
  return response;
};
export const setPassword = async (values) => {
  const response = await apiClient.post("/Sign/Reset", values);
  return response;
};

export const addCourseCommentLike = async (commentId) => {
  const response = await apiClient.post("/Course/AddCourseCommentLike", null, {
    params: { CourseCommandId: commentId },
  });
  return response.data;
};

export const addCourseCommentDissLike = async (commentId) => {
  const response = await apiClient.post(
    "/Course/AddCourseCommentDissLike",
    null,
    { params: { CourseCommandId: commentId } },
  );
  return response.data;
};

export const addCourseLike = async (courseId) => {
  const response = await apiClient.post("/Course/AddCourseLike", null, {
    params: { CourseId: courseId },
  });
  return response.data;
};

export const addCourseDissLike = async (courseId) => {
  const response = await apiClient.post("/Course/AddCourseDissLike", null, {
    params: { CourseId: courseId },
  });
  return response.data;
};

export const addReplyCourseComment = async (
  commentId,
  courseId,
  title,
  describe,
) => {
  const formData = new FormData();

  formData.append("CommentId", commentId);
  formData.append("CourseId", courseId);
  formData.append("Title", title);
  formData.append("Describe", describe);

  const response = await apiClient.post(
    "/Course/AddReplyCourseComment",
    formData,
  );

  return response.data;
};

export const addCommentCourse = async (courseId, title, describe) => {
  const formData = new FormData();

  formData.append("CourseId", courseId);
  formData.append("Title", title);
  formData.append("Describe", describe);

  const response = await apiClient.post("/Course/AddCommentCourse", formData);

  return response.data;
};

export const addNewsLike = async (newsId) => {
  const response = await apiClient.post(`/News/NewsLike/${newsId}`);
  return response.data;
};

export const addNewsDissLike = async (newsId) => {
  const response = await apiClient.post(`/News/NewsDissLike/${newsId}`);
  return response.data;
};

export const addNewsCommentLike = async (commentId, likeType) => {
  const response = await apiClient.post(
    `/News/CommentLike/${commentId}`,
    null,
    { params: { LikeType: likeType } },
  );
  return response.data;
};

export const addReplyNewsComment = async (
  newsId,
  title,
  describe,
  parentId,
) => {
  const response = await apiClient.post("/News/CreateNewsReplyComment", {
    newsId,
    title,
    describe,
    parentId,
  });

  return response.data;
};

export const addNewsComment = async (newsId, title, describe) => {
  const response = await apiClient.post("/News/CreateNewsComment", {
    newsId,
    title,
    describe,
  });

  return response.data;
};

export const createUser = async (values) => {
  const response = await apiClient.post("/User/CreateUser", values);
  return response.data;
};

export const addCourseToReserved = async (values) => {
  const response = await apiClient.post("/CourseReserve/ReserveAdd", values);
  return response;
};

export const setCourseRating = async (courseId, rateNumber) => {
  const response = await apiClient.post("/Course/SetCourseRating", null, {
    params: {
      CourseId: courseId,
      RateNumber: rateNumber,
    },
  });

  return response.data;
};

export const setNewsRating = async (newsId, rateNumber) => {
  const response = await apiClient.post("/News/NewsRate", null, {
    params: {
      NewsId: newsId,
      RateNumber: rateNumber,
    },
  });

  return response.data;
};
export const changePassword = async (value) => {
  const response = await apiClient.post("/SharePanel/ChangePassword", value);
  return response;
};
export const twoStepVerify = async (values) => {
  const response = await apiClient.put("/SharePanel/EditSecurity", values);
  return response;
};

export const addNewsFavorite = async (newsId) => {
  const response = await apiClient.post("/News/AddFavoriteNews", null, {
    params: {
      NewsId: newsId,
    },
  });

  return response.data;
};

export const deleteNewsFavorite = async (favoriteId) => {
  const response = await apiClient.delete("/News/DeleteFavoriteNews", {
    data: {
      deleteEntityId: favoriteId,
    },
  });

  return response.data;
};

export const addCourseFavorite = async (courseId) => {
  const response = await apiClient.post("/Course/AddCourseFavorite", {
    courseId,
  });
  return response.data;
};

export const deleteCourseFavorite = async (favoriteId) => {
  const formData = new FormData();
  formData.append("CourseFavoriteId", favoriteId);
  const response = await apiClient.delete("/Course/DeleteCourseFavorite", {
    data: formData,
  });
  return response.data;
};

export const addAccount = async (values) => {
  const response = await apiClient.post(
    "/v2/multiAccount/addAccount",
    values
  );

  if (response.data?.success && response.data?.token) {
    localStorage.setItem(
      "token",
      JSON.stringify(response.data.token)
    );
  }

  return response.data;
};


export const activeAccount = async (id) => {
  const response = await apiClient.patch(
    `/v2/multiAccount/activeAccount/${id}`
  );

  if (response.data?.success && response.data?.token) {
    localStorage.setItem(
      "token",
      JSON.stringify(response.data.token)
    );
  }

  return response.data;
};





export const addSessionFile = async (sessionId, files) => {
  try {
    if (!sessionId) {
      throw new Error("شناسه تکلیف معتبر نیست.");
    }

    if (!files || files.length === 0) {
      throw new Error("لطفاً حداقل یک فایل انتخاب کنید.");
    }

    const formData = new FormData();

    formData.append("SessionId", sessionId);

    Array.from(files).forEach((file) => {
      formData.append("SessionFiles", file);
    });

    const response = await apiClient.post(
      "/Session/AddSessionFile",
      formData
    );

    return response.data;

} catch (error) {
  console.error("UPLOAD ERROR DETAILS:", {
    status: error.response?.status,
    response: error.response?.data,
    prismaCode: error.response?.data?.code,
    prismaMeta: error.response?.data?.meta,
    sessionId,
    files: Array.from(files).map((file) => ({
      name: file.name,
      size: file.size,
      type: file.type,
    })),
  });

  throw error;
}

};


