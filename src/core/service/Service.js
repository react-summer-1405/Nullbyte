import axios from "axios";

const baseUrl = "http://87.107.2.216:3001/";

const apiClient = axios.create({
  baseURL: baseUrl,
});

export default apiClient;
