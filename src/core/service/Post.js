import apiClient from "./Service";

export const loginVerify = async (values) => {
  const response = await apiClient.post("/Sign/Login", values);
  localStorage.setItem("token", JSON.stringify(response.data.token));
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
