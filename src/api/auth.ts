import { http } from './http';
import type { AuthUser } from '../store/useAuthStore';

interface AuthResponse {
  token: string;
  user: AuthUser;
}

export const authApi = {
  register: (p: { name: string; email: string; password: string }) =>
    http<AuthResponse>('/auth/register', { body: p }),
  login: (p: { email: string; password: string }) => http<AuthResponse>('/auth/login', { body: p }),
};
