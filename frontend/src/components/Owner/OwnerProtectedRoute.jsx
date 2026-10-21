import { Navigate } from "react-router-dom";

function OwnerProtectedRoute({ children }) {
  const isOwner = localStorage.getItem("isOwner");

  if (isOwner !== "true") {
    return <Navigate to="/owner/become-owner" replace />;
  }

  return children;
}

export default OwnerProtectedRoute;