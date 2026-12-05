import { Navigate } from "react-router-dom";

function PrivateRoutes({ children, allowedRoles }) {
  let user = null;

  try {
    user = JSON.parse(localStorage.getItem("user"));
  } catch {
    localStorage.removeItem("user");
  }

  // User is not logged in -> redirect to Login page
  if (!user || !user.email) {
    return <Navigate to="/login" replace />;
  }

  const userRole = user.role || "user";

  // Logged in, but trying to open another role's route
  if (allowedRoles && !allowedRoles.includes(userRole)) {
    if (userRole === "admin") return <Navigate to="/admin" replace />;
    if (userRole === "manager") return <Navigate to="/manager" replace />;
    return <Navigate to="/" replace />;
  }

  return children;
}

export default PrivateRoutes;