import axios from "axios";

const axiosClient = axios.create({
  baseURL: "/api",
  withCredentials: true,
  headers: { "Content-Type": "application/json" }
});

let unauthorizedHandler = null;
export function setUnauthorizedHandler(handler) {
  unauthorizedHandler = handler;
}

axiosClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status;
    const url = error.config?.url || "";
    const skipAuthRedirect = error.config?.skipAuthRedirect;
    const isExpectedAuthCall =
      url.includes("/auth/login") ||
      url.includes("/auth/register") ||
      url.includes("/auth/logout");

    // Login/register failures and the first /me session check are normal.
    if (status === 401 && !skipAuthRedirect && !isExpectedAuthCall) {
      unauthorizedHandler?.();
    }
    return Promise.reject(error);
  }
);

export default axiosClient;