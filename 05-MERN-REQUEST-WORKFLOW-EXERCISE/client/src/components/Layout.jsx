import { Link, Outlet, useNavigate } from "react-router";
import { useAuth } from "../context/AuthContext";
export default function Layout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const handleLogout = async () => { await logout(); navigate("/login", { replace: true }); };
  return <><header><Link to="/dashboard" className="brand">Loan Request Portal</Link>{user && <nav><span>{user.name} · {user.role}</span><Link to="/requests">Requests</Link><button onClick={handleLogout}>Logout</button></nav>}</header><main><Outlet /></main></>;
}
