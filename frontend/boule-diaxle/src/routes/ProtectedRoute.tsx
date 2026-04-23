import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children, role }: any) {
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  // ❌ pas connecté
  if (!user.id) {
    return <Navigate to="/login" />;
  }

  // ❌ mauvais rôle
  if (role && user.role !== role) {
    return <Navigate to="/dashboard" />;
  }

  return children;
}