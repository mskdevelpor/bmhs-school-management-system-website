import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import type { Role } from '@/types';

export interface AuthUser {
  role: Role;
  email: string;
  name: string;
  id: string;
}

interface AuthContextValue {
  user: AuthUser | null;
  login: (role: Role, email: string, password: string) => AuthUser | null;
  logout: () => void;
  canAccess: (path: string) => boolean;
}

const AuthContext = createContext<AuthContextValue | null>(null);

const STORAGE_KEY = 'bmhs_auth_user';

interface Credential { email: string; password: string; name: string; }

const VALID_CREDENTIALS: Record<Role, Credential[]> = {
  admin: [
    { email: 'admin@bmhs.edu.pk', password: 'admin123', name: 'Shakeel Ahmad Faisal' },
    { email: 'bismillahmodelhighschool@gmail.com', password: 'admin123', name: 'Shakeel Ahmad Faisal' },
  ],
  teacher: [
    { email: 'teacher@bmhs.edu.pk', password: 'teacher123', name: 'Teacher' },
    { email: 'qari.abdul.rahman@bmhs.edu.pk', password: 'teacher123', name: 'Qari Abdul Rahman' },
    { email: 'ms..ayesha.khan@bmhs.edu.pk', password: 'teacher123', name: 'Ms. Ayesha Khan' },
    { email: 'ms..nadia.sheikh@bmhs.edu.pk', password: 'teacher123', name: 'Ms. Nadia Sheikh' },
    { email: 'mr..imran.yousaf@bmhs.edu.pk', password: 'teacher123', name: 'Mr. Imran Yousaf' },
    { email: 'mr..faisal.ahmed@bmhs.edu.pk', password: 'teacher123', name: 'Mr. Faisal Ahmed' },
    { email: 'ms..hina.raza@bmhs.edu.pk', password: 'teacher123', name: 'Ms. Hina Raza' },
    { email: 'mr..adnan.butt@bmhs.edu.pk', password: 'teacher123', name: 'Mr. Adnan Butt' },
    { email: 'mr..kamran.malik@bmhs.edu.pk', password: 'teacher123', name: 'Mr. Kamran Malik' },
  ],
  parent: [
    { email: 'parent@bmhs.edu.pk', password: 'parent123', name: 'Parent' },
  ],
  student: [
    { email: 'student@bmhs.edu.pk', password: 'student123', name: 'Student' },
    { email: 'student1@bmhs.edu.pk', password: 'student123', name: 'Ahmed Khan' },
    { email: 'student2@bmhs.edu.pk', password: 'student123', name: 'Ayesha Ahmed' },
  ],
};

const ROLE_ACCESS: Record<Role, string[]> = {
  admin: [
    '/dashboard', '/students', '/teachers', '/parents', '/attendance',
    '/fees', '/results', '/classes', '/timetable', '/announcements', '/settings',
  ],
  teacher: ['/dashboard', '/attendance', '/results', '/timetable', '/announcements'],
  parent: ['/dashboard', '/results', '/fees', '/announcements'],
  student: ['/dashboard', '/results', '/timetable', '/announcements'],
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);

  useEffect(() => {
    const stored = sessionStorage.getItem(STORAGE_KEY);
    if (stored) {
      try { setUser(JSON.parse(stored)); } catch { /* invalid */ }
    }
  }, []);

  function login(role: Role, email: string, password: string): AuthUser | null {
    const emailLower = email.toLowerCase().trim();

    // Admin emails override role
    const adminCreds = VALID_CREDENTIALS.admin;
    const adminMatch = adminCreds.find(
      (c) => c.email === emailLower && c.password === password
    );
    if (adminMatch) {
      const newUser: AuthUser = { role: 'admin', email, name: adminMatch.name, id: crypto.randomUUID() };
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(newUser));
      setUser(newUser);
      return newUser;
    }

    // Validate credentials for the selected role
    const roleCreds = VALID_CREDENTIALS[role];
    const match = roleCreds.find(
      (c) => c.email === emailLower && c.password === password
    );

    if (!match) return null;

    const name = match.name !== role.charAt(0).toUpperCase() + role.slice(1)
      ? match.name
      : email.split('@')[0].replace(/[._]/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());

    const newUser: AuthUser = { role, email, name, id: crypto.randomUUID() };
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(newUser));
    setUser(newUser);
    return newUser;
  }

  function logout() {
    sessionStorage.removeItem(STORAGE_KEY);
    setUser(null);
  }

  function canAccess(path: string): boolean {
    if (!user) return false;
    const allowed = ROLE_ACCESS[user.role] || [];
    return allowed.includes(path);
  }

  return (
    <AuthContext.Provider value={{ user, login, logout, canAccess }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
