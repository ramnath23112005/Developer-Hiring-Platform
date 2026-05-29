import { create } from 'zustand';
import type { User } from '@/types';

interface AuthState {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  setUser: (user: User | null) => void;
  setToken: (token: string | null) => void;
  setLoading: (loading: boolean) => void;
  logout: () => void;
  isAuthenticated: () => boolean;
  hasRole: (...roles: string[]) => boolean;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  token: null,
  isLoading: true,
  setUser: (user) => set({ user }),
  setToken: (token) => {
    if (token) {
      localStorage.setItem('token', token);
      document.cookie = `token=${token}; path=/; max-age=604800; SameSite=Lax`;
    } else {
      localStorage.removeItem('token');
      document.cookie = 'token=; path=/; max-age=0';
    }
    set({ token });
  },
  setLoading: (isLoading) => set({ isLoading }),
  logout: () => {
    localStorage.removeItem('token');
    document.cookie = 'token=; path=/; max-age=0';
    set({ user: null, token: null });
  },
  isAuthenticated: () => !!get().token && !!get().user,
  hasRole: (...roles) => {
    const user = get().user;
    return !!user && roles.includes(user.role);
  },
}));
