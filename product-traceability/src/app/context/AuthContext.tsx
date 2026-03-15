/**
 * Copyright (c) 2026 CÔNG TY TNHH TOLATECH
 * All rights reserved.
 */
import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';
import { type User, type UserRole, users } from '../data/mockData';

interface AuthContextType {
  currentUser: User | null;
  isLoggedIn: boolean;
  login: (email: string) => boolean;
  loginAsRole: (role: UserRole) => void;
  logout: () => void;
  hasPermission: (allowedRoles: UserRole[]) => boolean;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  const login = useCallback((email: string): boolean => {
    const user = users.find((u) => u.email === email && u.isActive);
    if (user) {
      setCurrentUser(user);
      return true;
    }
    return false;
  }, []);

  const loginAsRole = useCallback((role: UserRole) => {
    const user = users.find((u) => u.role === role && u.isActive);
    if (user) {
      setCurrentUser(user);
    }
  }, []);

  const logout = useCallback(() => {
    setCurrentUser(null);
  }, []);

  const hasPermission = useCallback(
    (allowedRoles: UserRole[]): boolean => {
      if (!currentUser) return false;
      return allowedRoles.includes(currentUser.role);
    },
    [currentUser]
  );

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        isLoggedIn: !!currentUser,
        login,
        loginAsRole,
        logout,
        hasPermission,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
