import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";

export default function RoleRedirect() {
  const { token, role } = useSelector((state) => state.auth);

  if (!token) return <Navigate to="/login" />;

  if (role === "ADMIN") return <Navigate to="/admin/dashboard" />;
  if (role === "OWNER") return <Navigate to="/owner/dashboard" />;
  if (role === "USER") return <Navigate to="/user/stores" />;

  return <Navigate to="/login" />;
}
