import axios from "axios";

const baseUrl = "https://fe-api.hexorix.net/";
// const baseUrl = "http://87.107.2.216:3001/";
const apiClient = axios.create({
  baseURL: baseUrl,
});

apiClient.interceptors.request.use((config) => {
  const token = JSON.parse(localStorage.getItem("token"));

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default apiClient;
