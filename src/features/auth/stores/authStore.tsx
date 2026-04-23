import { create } from 'zustand';
import { verifyLogin } from '../api/auth.api';
import type { LoginPayload, User } from '../../../app/auth/authContext';

export interface AuthState {
  user: User | null;
  loading: boolean;
  error: string | null;  
  loginUser: (payload: LoginPayload) => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null as User | null,
  loading: false as boolean,
  error: null as string | null,
  loginUser: async (payload: LoginPayload) => {
    try {
      set({ loading: true, error: null });
      console.log('Attempting login with payload:', payload);
      const userData = await verifyLogin(payload);
      set({ user: userData, loading: false });
    } catch (error) {
      set({ error: (error as Error).message, loading: false });
    }
  },
}));
