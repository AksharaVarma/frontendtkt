import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8093",// your backend port
  withCredentials: true // 🔥 REQUIRED for session
});

export default api;