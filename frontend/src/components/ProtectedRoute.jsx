import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

// Spinner shown while auth state is being initialized
const LoadingSpinner = () => (
  <div className="spinner-container">
    <div className="spinner"></div>
    <p>Loading...</p>
  </div>
);

// Wraps routes that require authentication
const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();

  // Wait for auth check to complete before redirecting
  if (loading) return <LoadingSpinner />;

  return isAuthenticated ? children : <Navigate to="/login" replace />;
};

export default ProtectedRoute;
