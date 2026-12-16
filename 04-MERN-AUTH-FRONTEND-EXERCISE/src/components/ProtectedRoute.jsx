import { Navigate, Outlet } from "react-router";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute() {
  const { status } = useAuth();
  if (status === "loading") return <p className="center">Checking session...</p>;
  return status === "authenticated" ? <Outlet /> : <Navigate to="/login" replace />;
}