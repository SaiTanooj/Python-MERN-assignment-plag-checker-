import axios from "axios";
const API_BASE = import.meta.env.VITE_API_URL || "http:
const instance = axios.create({
baseURL: API_BASE,
timeout: 10000
});
instance.interceptors.request.use((config) => {
const token = localStorage.getItem("vv_token");
if (token) config.headers.Authorization = `Bearer ${token}`;
return config;
});
export default instance;