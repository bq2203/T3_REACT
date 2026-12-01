import { createContext, useState, useCallback, useMemo } from 'react';
import { authService } from '../services/authService';

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => authService.getSession());

  const login = useCallback(async (email, password) => setUser(await authService.login(email, password)), []);
  const register = useCallback(async (data) => setUser(await authService.register(data)), []);
  const logout = useCallback(() => { authService.logout(); setUser(null); }, []);

  const value = useMemo(
    () => ({ user, isAuth: !!user, isAdmin: user?.role === 'admin', login, register, logout }),
    [user, login, register, logout]
  );
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
