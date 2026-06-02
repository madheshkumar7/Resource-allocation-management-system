import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children, allowedRole }) {
  const role = localStorage.getItem("role");

  if (!role) return <Navigate to="/" />;

  if (allowedRole && role !== allowedRole) {
    return <h2>Access Denied ❌</h2>;
  }

  return children;
}