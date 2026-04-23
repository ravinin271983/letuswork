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

  if (loading) return null;

  if (!isAuthenticated) return <Navigate to="/login" />;

  if (permission && !hasPermission(permission)) {
    return <Navigate to="/unauthorized" />;
  }

  return children;
};