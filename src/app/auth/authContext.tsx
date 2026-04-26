import { createContext, useContext } from "react";

export interface User {
    id: string;
    name: string;
    email: string;
    role: string;
    permissions: string[];
}

export interface LoginPayload {
    email: string;
    password: string;
}

export interface AuthContextType {
    user: User | null;
    isAuthenticated: boolean;
    loading: boolean;

    login: (credentials: LoginPayload) => Promise<User>;
    logout: () => Promise<void>;

    hasPermission: (permission: string) => boolean;
    hasRole: (role: string) => boolean;
}

export const AuthContext = createContext<AuthContextType | null>(null);

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error("useAuth must be used within AuthProvider");
    }
    return context;
};
