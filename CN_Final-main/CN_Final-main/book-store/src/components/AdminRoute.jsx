import { Navigate } from "react-router-dom";

export default function AdminRoute({ children }) {
  const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;
  const role = typeof window !== "undefined" ? localStorage.getItem("role") : null;

  if (!token) return <Navigate to="/login" replace />;
  if (role !== "admin") return <Navigate to="/catalog" replace />;

  return children;
}
