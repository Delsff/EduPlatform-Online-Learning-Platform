import { useAuthStore } from '../store/useAuthStore';

export const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:4000/api';

export async function http<T>(
  path: string,
  options: { method?: 'GET' | 'POST' | 'PATCH' | 'DELETE'; body?: unknown } = {},
): Promise<T> {
  const token = useAuthStore.getState().token;
  const res = await fetch(`${API_URL}${path}`, {
    method: options.method ?? (options.body ? 'POST' : 'GET'),
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: options.body ? JSON.stringify(options.body) : undefined,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    if (res.status === 401 && token) useAuthStore.getState().logout();
    throw new Error(data.message ?? 'Something went wrong');
  }
  return data as T;
}
