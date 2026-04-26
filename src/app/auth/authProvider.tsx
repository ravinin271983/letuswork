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

  const login = async (payload: LoginPayload): Promise<User> => {
    try {
      const userData = await verifyLogin(payload);
      setUser(userData);
      console.log("Login successful:", userData);
      localStorage.setItem("user", JSON.stringify(userData));
      setLoading(false);
      return userData;
    } catch (error) {
      console.warn("Login failed:", error);
      setLoading(false);
      throw error;
    }
  };

  const logout = async (): Promise<void> => {
    setUser(null);
    localStorage.removeItem("user");
    console.log("User logged out");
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