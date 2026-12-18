import { Navigate, Outlet } from "react-router";
import { useAuth } from "../context/AuthContext";
export function ProtectedRoute() {
  const { user, loading } = useAuth();
  if (loading) return <p className="center">Loading session…</p>;
  return user ? <Outlet /> : <Navigate to="/login" replace />;
}
export function PublicOnlyRoute() {
  const { user, loading } = useAuth();
  if (loading) return <p className="center">Loading…</p>;
  return user ? <Navigate to="/dashboard" replace /> : <Outlet />;
}
export function RoleRoute({ role }) {
  const { user } = useAuth();
  return user?.role === role ? <Outlet /> : <Navigate to="/not-allowed" replace />;
}
