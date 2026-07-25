import { createContext } from 'react';
import type { AuthLoginRequest } from '../types';

export interface AuthState {
  isAuthenticated: boolean;
  isLoading: boolean;
  userEmail: string | null;
  userRole: string | null;
}

export interface AuthContextType extends AuthState {
  login: (credentials: AuthLoginRequest) => Promise<void>;
  logout: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextType | null>(null);
