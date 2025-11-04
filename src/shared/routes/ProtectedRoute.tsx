// @shared/routes/ProtectedRoute.tsx
import { useAuth } from "@shared/contexts/AuthContext";
import { Navigate } from "react-router-dom";
import { Loader } from "@mantine/core";

export const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return <Loader size="xl" variant="bars" />;
  }

  return isAuthenticated ? children : <Navigate to="/login" replace />;
};