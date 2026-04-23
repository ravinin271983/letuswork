export interface AuthService {
  verifyLogin(payload: LoginPayload): Promise<void>;
  logout(): Promise<void>;
  getCurrentUser(): Promise<any>;
}