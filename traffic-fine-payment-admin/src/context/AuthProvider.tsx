import { useState, useCallback, useEffect } from 'react';
import type { ReactNode } from 'react';
import api from '../services/api';
import type { AuthLoginRequest } from '../types';
import { AuthContext } from './AuthContext';
import type { AuthState } from './AuthContext';

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AuthState>({
    isAuthenticated: false,
    isLoading: true,
    userEmail: null,
    userRole: null,
  });

  useEffect(() => {
    const checkAuth = async () => {
      const stored = localStorage.getItem('trafficsl_auth');
      if (stored) {
        const parsed = JSON.parse(stored);
        setState({
          isAuthenticated: true,
          isLoading: false,
          userEmail: parsed.email,
          userRole: parsed.role,
        });
        return;
      }

      setState((prev) => ({ ...prev, isLoading: false }));
    };

    checkAuth();
  }, []);

  const login = useCallback(async (credentials: AuthLoginRequest) => {
    try {
      await api.post('/auth/login', credentials);
      const authData = { email: credentials.email, role: 'ADMIN' };
      localStorage.setItem('trafficsl_auth', JSON.stringify(authData));

      setState({
        isAuthenticated: true,
        isLoading: false,
        userEmail: credentials.email,
        userRole: 'ADMIN',
      });
    } catch {
      throw new Error('Invalid credentials');
    }
  }, []);

  const logout = useCallback(async () => {
    try {
      await api.post('/auth/logout');
    } catch {
      // Continue logout even if API fails
    }
    localStorage.removeItem('trafficsl_auth');
    setState({
      isAuthenticated: false,
      isLoading: false,
      userEmail: null,
      userRole: null,
    });
  }, []);

  return (
    <AuthContext.Provider value={{ ...state, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
