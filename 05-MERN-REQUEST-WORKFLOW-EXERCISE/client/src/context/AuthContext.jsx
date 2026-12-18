import { createContext, useContext, useEffect, useState } from "react";
import { meApi, loginApi, logoutApi } from "../api/authApi";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notice, setNotice] = useState("");

  const refresh = async () => {
    try {
      const { data } = await meApi();
      setUser(data.data);
    } catch {
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refresh();
    const onExpired = event => {
      setNotice(event.detail || "Session expired. Please log in again.");
      setUser(null);
    };
    window.addEventListener("session-expired", onExpired);
    return () => window.removeEventListener("session-expired", onExpired);
  }, []);

  const login = async credentials => {
    const { data } = await loginApi(credentials);
    setUser(data.data);
    setNotice("");
    return data.message;
  };

  const logout = async () => {
    try { await logoutApi(); }
    finally { setUser(null); }
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout, refresh, notice, setNotice }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
