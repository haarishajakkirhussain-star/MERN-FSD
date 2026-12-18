import axios from "axios";

const axiosClient = axios.create({
  baseURL: "/api",
  withCredentials: true,
  headers: { "Content-Type": "application/json" }
});

axiosClient.interceptors.response.use(
  response => response,
  error => {
    if (!error.response) {
      error.message = "Cannot reach the server. Please try again.";
    } else if (
      error.response.status === 401 &&
      !error.config?.url?.includes("/auth/login")
    ) {
      window.dispatchEvent(new CustomEvent("session-expired", {
        detail: error.response.data?.message || "Session expired. Please log in again."
      }));
    }
    return Promise.reject(error);
  }
);

export default axiosClient;
