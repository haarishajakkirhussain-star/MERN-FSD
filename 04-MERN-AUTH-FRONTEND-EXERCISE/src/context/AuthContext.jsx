import {
  createContext, useCallback, useContext, useEffect, useMemo, useState
} from "react";
import { useNavigate } from "react-router";
import { getCurrentUser, loginUser, logoutUser } from "../api/authApi";
import { setUnauthorizedHandler } from "../api/axiosClient";

const AuthContext = createContext(null);

function getUserFromResponse(responseData) {
  // Exercise 2/3 response contract: { success, message, data: user }.
  return responseData?.data?.user || responseData?.data || null;
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [status, setStatus] = useState("loading");
  const [sessionMessage, setSessionMessage] = useState("");
  const navigate = useNavigate();

  const handleUnauthorized = useCallback(() => {
    setUser(null);
    setStatus("guest");
    setSessionMessage("Session expired. Please log in again.");
    navigate("/login", { replace: true });
  }, [navigate]);

  useEffect(() => {
    setUnauthorizedHandler(handleUnauthorized);
    return () => setUnauthorizedHandler(null);
  }, [handleUnauthorized]);

  const restoreSession = useCallback(async () => {
    try {
      const response = await getCurrentUser(true);
      setUser(getUserFromResponse(response.data));
      setStatus("authenticated");
    } catch {
      // The first 401 from /me simply means the visitor is a guest.
      setUser(null);
      setStatus("guest");
    }
  }, []);

  useEffect(() => {
    restoreSession();
  }, [restoreSession]);

  const login = useCallback(async (credentials) => {
    const response = await loginUser(credentials);
    const loggedInUser = getUserFromResponse(response.data);
    setUser(loggedInUser);
    setStatus("authenticated");
    setSessionMessage("");
    return loggedInUser;
  }, []);

  const logout = useCallback(async () => {
    try {
      await logoutUser();
    } finally {
      setUser(null);
      setStatus("guest");
      setSessionMessage("");
      navigate("/login", { replace: true });
    }
  }, [navigate]);

  const reloadProfile = useCallback(async () => {
    const response = await getCurrentUser(false);
    const currentUser = getUserFromResponse(response.data);
    setUser(currentUser);
    setStatus("authenticated");
    return currentUser;
  }, []);

  const value = useMemo(() => ({
    user, status, sessionMessage, setSessionMessage,
    login, logout, restoreSession, reloadProfile
  }), [user, status, sessionMessage, login, logout, restoreSession, reloadProfile]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const value = useContext(AuthContext);
  if (!value) throw new Error("useAuth must be used inside AuthProvider");
  return value;
}