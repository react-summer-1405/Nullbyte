import axios from "axios";

const apiClient = axios.create({
  baseURL: "http://87.107.2.216:3001/",
  timeout: 15000,
});

apiClient.interceptors.request.use((config) => {
  const storedToken = localStorage.getItem("token");

  if (!storedToken) return config;

  let token;

  try {
    token = JSON.parse(storedToken);
  } catch {
    if (/^[\w-]+\.[\w-]+\.[\w-]+$/.test(storedToken)) {
      token = storedToken;
    }
  }

  if (
    typeof token === "string" &&
    token.trim() &&
    token !== "undefined" &&
    token !== "null"
  ) {
    config.headers.Authorization = `Bearer ${token}`;
  } else {
    localStorage.removeItem("token");
  }

  return config;
});

export default apiClient;