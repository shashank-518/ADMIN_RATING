import { useSelector, useDispatch } from "react-redux";
import { Navigate } from "react-router-dom";
import { logout } from "../redux/Slice/authSlice";

export default function ProtectedRoute({ allowedRoles, children }) {
  const dispatch = useDispatch();
  const { token, user } = useSelector((state) => state.auth);

  if (!token || !user) {
    return <Navigate to="/login" />;
  }

  if (!allowedRoles.includes(user.role)) {
    dispatch(logout());
    return <Navigate to="/login" />;
  }

  return children;
}
