// Frontend API client — talks to the Express backend in /backend.
// Configure with VITE_API_URL (defaults to http://localhost:4000).

const BASE =
  (import.meta as any).env?.VITE_API_URL?.replace(/\/$/, "") ||
  "http://localhost:4000";

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE}${path}`, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...(init?.headers ?? {}),
    },
  });
  if (!res.ok) {
    let body: any = null;
    try {
      body = await res.json();
    } catch {
      /* ignore */
    }
    throw new Error(body?.error || `Request failed (${res.status})`);
  }
  return res.json() as Promise<T>;
}

export const api = {
  health: () => request<{ ok: boolean }>("/api/health"),

  contact: {
    create: (data: {
      name: string;
      email: string;
      message: string;
      source?: string;
      meta?: { projectType?: string; budget?: string; timeline?: string };
    }) =>
      request<{ ok: true; id: string }>("/api/contact", {
        method: "POST",
        body: JSON.stringify(data),
      }),
  },

  bookings: {
    create: (data: {
      name: string;
      email: string;
      tier: "starter" | "mini-mvp" | "hourly";
      preferredAt?: string;
      notes?: string;
    }) =>
      request<{ ok: true; id: string }>("/api/bookings", {
        method: "POST",
        body: JSON.stringify(data),
      }),
  },

  chat: {
    send: (data: {
      sessionId?: string;
      messages: { role: "user" | "assistant" | "system"; content: string }[];
    }) =>
      request<{
        reply: string;
        lead: Record<string, string> | null;
        sessionId: string | null;
      }>("/api/chat", { method: "POST", body: JSON.stringify(data) }),
  },

  auth: {
    login: (email: string, password: string) =>
      request<{ token: string; user: { id: string; email: string } }>(
        "/api/auth/login",
        { method: "POST", body: JSON.stringify({ email, password }) }
      ),
  },
};
