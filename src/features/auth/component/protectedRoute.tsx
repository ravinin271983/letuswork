import { Navigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

export const ProtectedRoute = ({
  children,
  permission,
}: {
  children: React.ReactNode;
  permission?: string;
}) => {
  const { isAuthenticated, loading, hasPermission } = useAuth();
  console.log('ProtectedRoute - isAuthenticated:', isAuthenticated, 'loading:', loading);
  if (loading) return null;

  if (!isAuthenticated) return <Navigate to="/login" />;

  if (permission && !hasPermission(permission)) {
    return <Navigate to="/unauthorized" />;
  }

  return children;
};