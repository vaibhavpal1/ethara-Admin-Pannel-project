import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "@/lib/auth";

export function ProtectedRoute() {
  const { loading } = useAuth();
  const token = localStorage.getItem("token");

  if (loading) return null;
  if (!token) return <Navigate to="/login" replace />;
  return <Outlet />;
}
