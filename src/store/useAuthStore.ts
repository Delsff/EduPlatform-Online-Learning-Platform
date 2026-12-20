import { create } from 'zustand';
import { createJSONStorage, persist, type StateStorage } from 'zustand/middleware';

export interface AuthUser {
  id: string;
  name: string;
  email: string;
}

const KEY = 'totc-auth';

let remember = localStorage.getItem(KEY) !== null || sessionStorage.getItem(KEY) === null;

const authStorage: StateStorage = {
  getItem: (name) => localStorage.getItem(name) ?? sessionStorage.getItem(name),
  setItem: (name, value) => {
    const [target, other] = remember
      ? [localStorage, sessionStorage]
      : [sessionStorage, localStorage];
    target.setItem(name, value);
    other.removeItem(name);
  },
  removeItem: (name) => {
    localStorage.removeItem(name);
    sessionStorage.removeItem(name);
  },
};

interface AuthState {
  token: string | null;
  user: AuthUser | null;
  setAuth: (token: string, user: AuthUser, rememberMe?: boolean) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      token: null,
      user: null,
      setAuth: (token, user, rememberMe = true) => {
        remember = rememberMe;
        set({ token, user });
      },
      logout: () => set({ token: null, user: null }),
    }),
    { name: KEY, storage: createJSONStorage(() => authStorage) },
  ),
);
