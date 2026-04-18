import { create } from "zustand";
import type { Me } from "./types";
import { api } from "./api";

interface AuthState {
  me: Me | null;
  loading: boolean;
  init: () => Promise<void>;
  login: (u: string, p: string) => Promise<Me>;
  logout: () => Promise<void>;
}

export const useAuth = create<AuthState>((set) => ({
  me: null,
  loading: true,
  async init() {
    try {
      const me = await api.me();
      set({ me, loading: false });
    } catch {
      set({ me: null, loading: false });
    }
  },
  async login(u, p) {
    const me = await api.login(u, p);
    set({ me });
    return me;
  },
  async logout() {
    await api.logout();
    set({ me: null });
  },
}));
