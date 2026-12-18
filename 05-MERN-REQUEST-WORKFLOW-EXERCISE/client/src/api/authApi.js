import api from "./axiosClient";
export const registerApi = data => api.post("/auth/register", data);
export const loginApi = data => api.post("/auth/login", data);
export const logoutApi = () => api.post("/auth/logout");
export const meApi = () => api.get("/auth/me");
