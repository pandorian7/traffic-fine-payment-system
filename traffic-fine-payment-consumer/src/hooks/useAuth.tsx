import { createContext, useContext, useState, useCallback } from 'react';
import type { ReactNode } from 'react';
import type { AuthUser, RegisterRequest, LoginRequest } from '../types/fine.types';
import { login as apiLogin, register as apiRegister, logout as apiLogout } from '../api/authApi';

/* ─────────────────────────────────────────────────────────────
   Context shape
───────────────────────────────────────────────────────────── */
interface AuthContextValue {
  user: AuthUser | null;
  isLoggedIn: boolean;
  login: (req: LoginRequest) => Promise<void>;
  register: (req: RegisterRequest) => Promise<void>;
  logout: () => Promise<void>;
  /** Call after successful login to store user display info locally */
  setUser: (u: AuthUser | null) => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

/* ─────────────────────────────────────────────────────────────
   Provider
───────────────────────────────────────────────────────────── */
export function AuthProvider({ children }: { children: ReactNode }) {
  // User info is NOT persisted across hard refreshes intentionally —
  // the auth cookie IS persisted by the browser automatically.
  // On reload the user would need to re-login, which is acceptable for now.
  const [user, setUser] = useState<AuthUser | null>(null);

  const login = useCallback(async (req: LoginRequest) => {
    await apiLogin(req);
  }, []);

  const register = useCallback(async (req: RegisterRequest) => {
    await apiRegister(req);
  }, []);

  const logout = useCallback(async () => {
    await apiLogout();
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider value={{ user, isLoggedIn: !!user, login, register, logout, setUser }}>
      {children}
    </AuthContext.Provider>
  );
}

/* ─────────────────────────────────────────────────────────────
   Hook
───────────────────────────────────────────────────────────── */
export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>');
  return ctx;
}
