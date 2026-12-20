import { useMutation } from '@tanstack/react-query';
import { authApi } from '../api/auth';
import { useAuthStore } from '../store/useAuthStore';

type LoginInput = { email: string; password: string; remember: boolean };
type RegisterInput = { name: string; email: string; password: string; remember: boolean };

export const useLogin = () => {
  const setAuth = useAuthStore((s) => s.setAuth);
  return useMutation({
    mutationFn: (v: LoginInput) => authApi.login({ email: v.email, password: v.password }),
    onSuccess: ({ token, user }, v) => setAuth(token, user, v.remember),
  });
};

export const useRegister = () => {
  const setAuth = useAuthStore((s) => s.setAuth);
  return useMutation({
    mutationFn: (v: RegisterInput) =>
      authApi.register({ name: v.name, email: v.email, password: v.password }),
    onSuccess: ({ token, user }, v) => setAuth(token, user, v.remember),
  });
};
