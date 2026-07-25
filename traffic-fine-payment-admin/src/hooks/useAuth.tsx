import { createContext, useContext, useState, useCallback, useEffect } from 'react';
import type { ReactNode } from 'react';
import api from '../services/api';
import type { AuthLoginRequest } from '../types';

interface AuthState {
  isAuthenticated: boolean;
  isLoading: boolean;
  userEmail: string | null;
  userRole: string | null;
}

interface AuthContextType extends AuthState {
  login: (credentials: AuthLoginRequest) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AuthState>({
    isAuthenticated: false,
    isLoading: true,
    userEmail: null,
    userRole: null,
  });

  // Check if user is already authenticated on mount
  useEffect(() => {
    const checkAuth = async () => {
      // Backend does not implement /auth/me, so we rely solely on the HttpOnly cookie for actual auth
      // and localStorage for persisting UI state across reloads.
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

export function useAuth(): AuthContextType {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
