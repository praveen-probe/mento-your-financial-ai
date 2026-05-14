import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type User = {
  name: string;
  email: string;
  phone: string;
  initials: string;
  username?: string;
  avatar?: string | null;
  preferences?: string[];
  onboarded?: boolean;
};

type Ctx = {
  user: User | null;
  signIn: (u: User) => void;
  updateUser: (patch: Partial<User>) => void;
  signOut: () => void;
  ready: boolean;
};

const KEY = "mento.user";
const AuthCtx = createContext<Ctx>({
  user: null,
  signIn: () => {},
  updateUser: () => {},
  signOut: () => {},
  ready: false,
});

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setUser(JSON.parse(raw));
    } catch {}
    setReady(true);
  }, []);

  const signIn = (u: User) => {
    setUser(u);
    try { localStorage.setItem(KEY, JSON.stringify(u)); } catch {}
  };
  const updateUser = (patch: Partial<User>) => {
    setUser((prev) => {
      const next = { ...(prev ?? ({} as User)), ...patch } as User;
      try { localStorage.setItem(KEY, JSON.stringify(next)); } catch {}
      return next;
    });
  };
  const signOut = () => {
    setUser(null);
    try { localStorage.removeItem(KEY); } catch {}
  };

  return (
    <AuthCtx.Provider value={{ user, signIn, updateUser, signOut, ready }}>
      {children}
    </AuthCtx.Provider>
  );
}

export const useAuth = () => useContext(AuthCtx);