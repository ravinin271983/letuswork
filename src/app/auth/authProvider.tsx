import { useState, useEffect } from "react";
import { type User, type LoginPayload, AuthContext } from "./authContext";
import { verifyLogin } from "../../features/auth/api/auth.api";

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  // Restore session on refresh
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const login = async (payload: LoginPayload) => {
    try {
      setLoading(true);
      const userData = await verifyLogin(payload);
      setUser(userData);
      localStorage.setItem("user", JSON.stringify(userData));
      setLoading(false);
    } catch (error) {
      console.error("Login failed:", error);
      setLoading(false);
    }
  };

  const logout = async () => {
    setUser(null);
    localStorage.removeItem("user");
  };

  const hasPermission = (permission: string) => {
    return user?.permissions.includes(permission) || false;
  }

  const hasRole = (role: string) => {
    return user?.role === role || false;
  }

  const value = {
    user,
    isAuthenticated: !!user,
    loading,
    login,
    logout,
    hasPermission,
    hasRole,
  };

  if (loading) {
    console.log('loading: ', loading);
    return null; // or loader
  }
    

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};