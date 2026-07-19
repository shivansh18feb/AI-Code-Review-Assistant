import { Navigate } from "react-router-dom";

/**
 * Guards a route so only users with role=ADMIN can access it.
 * Regular users are redirected to /dashboard.
 */
function AdminRoute({ children }) {
  const token = localStorage.getItem("token");
  const role  = localStorage.getItem("role");

  if (!token) return <Navigate to="/login" replace />;
  if (role !== "ADMIN") return <Navigate to="/dashboard" replace />;

  return children;
}

export default AdminRoute;
