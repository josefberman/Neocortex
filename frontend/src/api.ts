import type { DashboardResponse, Me, Scope, Topic } from "./types";

async function http<T>(url: string, init?: RequestInit): Promise<T> {
  const res = await fetch(url, {
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      ...(init?.headers || {}),
    },
    ...init,
  });
  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(text || `HTTP ${res.status}`);
  }
  if (res.status === 204) return undefined as T;
  return (await res.json()) as T;
}

export const api = {
  me: () => http<Me>("/api/me"),
  login: (username: string, password: string) =>
    http<Me>("/api/login", {
      method: "POST",
      body: JSON.stringify({ username, password }),
    }),
  logout: () => http<{ ok: boolean }>("/api/logout", { method: "POST" }),

  dashboard: (topic: Topic, scope: Scope) =>
    http<DashboardResponse>(`/api/dashboard/${topic}?scope=${scope}`),

  admin: {
    users: () => http<any[]>("/api/admin/users"),
    metrics: () => http<any>("/api/admin/metrics"),
    sources: () => http<any[]>("/api/admin/sources"),
    refresh: () => http<any>("/api/admin/refresh", { method: "POST" }),
    audit: () => http<any[]>("/api/admin/audit"),
    toggleSource: (id: number, enabled: boolean) =>
      http(`/api/admin/sources/${id}`, {
        method: "PATCH",
        body: JSON.stringify({ enabled }),
      }),
    updateUser: (id: number, body: Record<string, unknown>) =>
      http(`/api/admin/users/${id}`, {
        method: "PATCH",
        body: JSON.stringify(body),
      }),
    createUser: (body: Record<string, unknown>) =>
      http("/api/admin/users", {
        method: "POST",
        body: JSON.stringify(body),
      }),
  },
};
