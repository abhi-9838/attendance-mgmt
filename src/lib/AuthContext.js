'use client';
import { createContext, useContext, useState, useEffect } from 'react';
import { USERS } from '../data/mockData';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem('school_user');
    if (stored) {
      try { setUser(JSON.parse(stored)); } catch {}
    }
    setLoading(false);
  }, []);

  function login(username, password, role) {
    const found = USERS.find(u => u.username === username && u.password === password && u.role === role);
    if (!found) return false;
    const safe = { id: found.id, name: found.name, role: found.role, email: found.email, subject: found.subject };
    setUser(safe);
    localStorage.setItem('school_user', JSON.stringify(safe));
    return true;
  }

  function logout() {
    setUser(null);
    localStorage.removeItem('school_user');
  }

  return <AuthContext.Provider value={{ user, login, logout, loading }}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
