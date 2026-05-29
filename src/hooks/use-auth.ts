'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/auth-store';
import axios from 'axios';

export function useAuth(requireAuth = false) {
  const router = useRouter();
  const { user, token, isLoading, setUser, setToken, setLoading, logout } = useAuthStore();

  useEffect(() => {
    const storedToken = localStorage.getItem('token');
    if (storedToken && !user) {
      setToken(storedToken);
      axios.get('/api/auth/me', {
        headers: { Authorization: `Bearer ${storedToken}` },
      })
        .then((res) => {
          if (res.data.success) {
            setUser(res.data.data);
          } else {
            logout();
          }
        })
        .catch(() => {
          logout();
        })
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!isLoading && requireAuth && !user) {
      router.push('/login');
    }
  }, [isLoading, requireAuth, user, router]);

  const login = async (email: string, password: string) => {
    const res = await axios.post('/api/auth/login', { email, password });
    if (res.data.success) {
      setToken(res.data.token);
      setUser(res.data.user);
      return { success: true };
    }
    return { success: false, error: res.data.error || 'Login failed' };
  };

  const register = async (data: { email: string; password: string; name: string; username: string; role?: string }) => {
    const res = await axios.post('/api/auth/register', data);
    if (res.data.success) {
      setToken(res.data.token);
      setUser(res.data.user);
      return { success: true };
    }
    return { success: false, error: res.data.error || 'Registration failed' };
  };

  return { user, token, isLoading, login, register, logout, isAuthenticated: !!user };
}
