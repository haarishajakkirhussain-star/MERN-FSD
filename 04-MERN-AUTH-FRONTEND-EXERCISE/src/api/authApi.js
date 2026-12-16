import axiosClient from "./axiosClient";

export const registerUser = (payload) =>
  axiosClient.post("/auth/register", payload);

export const loginUser = (payload) =>
  axiosClient.post("/auth/login", payload);

export const getCurrentUser = (skipAuthRedirect = false) =>
  axiosClient.get("/auth/me", { skipAuthRedirect });

export const logoutUser = () =>
  axiosClient.post("/auth/logout");