import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { ApiError } from '@/api/types';
import { getCurrentUser } from '@/shared/services/user.service';
import type { User } from '@/shared/types/auth.types';

const TOKEN_KEY = 'access_token';

interface AuthContextValue {
  user: User | null;
  isAuthenticated: boolean;
  isReady: boolean;
  login: (token: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

function readStoredToken(): string | null {
  return localStorage.getItem(TOKEN_KEY);
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(() => readStoredToken());
  const [isReady, setIsReady] = useState(false);

  const logout = useCallback(() => {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem('user');
    setToken(null);
    setUser(null);
  }, []);

  const loadCurrentUser = useCallback(async () => {
    const currentUser = await getCurrentUser();
    setUser(currentUser);
  }, []);

  const login = useCallback(
    async (accessToken: string) => {
      localStorage.setItem(TOKEN_KEY, accessToken);
      setToken(accessToken);
      try {
        await loadCurrentUser();
      } catch (error) {
        logout();
        throw error;
      }
    },
    [loadCurrentUser, logout],
  );

  useEffect(() => {
    let cancelled = false;

    const bootstrap = async () => {
      if (!readStoredToken()) {
        if (!cancelled) {
          setIsReady(true);
        }
        return;
      }

      try {
        await loadCurrentUser();
      } catch (error) {
        if (!cancelled && error instanceof ApiError && error.status === 401) {
          logout();
        }
      } finally {
        if (!cancelled) {
          setIsReady(true);
        }
      }
    };

    void bootstrap();

    return () => {
      cancelled = true;
    };
  }, [loadCurrentUser, logout]);

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(token),
      isReady,
      login,
      logout,
    }),
    [user, token, isReady, login, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}
