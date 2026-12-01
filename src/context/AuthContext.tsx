import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { api } from "../api/client";
import type { User } from "../types";

interface AuthContextValue {
  user: User | null;
  loading: boolean;
  login: (username: string, password: string) => Promise<void>;
  logout: () => void;
}
const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem("wms_user");
    return saved ? JSON.parse(saved) as User : null;
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("wms_access");
    if (!token) { setLoading(false); return; }
    api.get("/auth/me/").then(({ data }) => {
      setUser(data); localStorage.setItem("wms_user", JSON.stringify(data));
    }).catch(() => setUser(null)).finally(() => setLoading(false));
  }, []);

  async function login(username: string, password: string) {
    const { data } = await api.post("/auth/login/", { username, password });
    localStorage.setItem("wms_access", data.access);
    localStorage.setItem("wms_refresh", data.refresh);
    const me = await api.get("/auth/me/");
    setUser(me.data);
    localStorage.setItem("wms_user", JSON.stringify(me.data));
  }
  function logout() {
    localStorage.removeItem("wms_access"); localStorage.removeItem("wms_refresh");
    localStorage.removeItem("wms_user"); setUser(null);
  }
  return <AuthContext.Provider value={{ user, loading, login, logout }}>{children}</AuthContext.Provider>;
}
export function useAuth() {
  const value = useContext(AuthContext);
  if (!value) throw new Error("useAuth must be used inside AuthProvider");
  return value;
}
