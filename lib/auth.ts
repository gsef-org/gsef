export type MemberTier = "Regular Member" | "Associate Member" | "Supporting Member & Supporting Officer";

export interface Member {
  id: string;
  handle: string;
  name: string;
  email: string;
  tier: MemberTier;
  joined: string;
  status: "active" | "inactive";
}

export interface AuthSession {
  authenticated: boolean;
  role: "member" | "admin" | null;
  handle: string | null;
  memberId: string | null;
}

const SESSION_KEY = "gsef_session";

export function isClient() {
  return typeof window !== "undefined";
}

export function getSession(): AuthSession | null {
  if (!isClient()) return null;
  try {
    const raw = sessionStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as AuthSession;
  } catch {
    return null;
  }
}

export function setSession(session: AuthSession) {
  if (!isClient()) return;
  sessionStorage.setItem(SESSION_KEY, JSON.stringify(session));
}

export function clearSession() {
  if (!isClient()) return;
  sessionStorage.removeItem(SESSION_KEY);
}

export const ADMIN_PASSWORD = "gsef-admin-2026";

export function isAuthenticated(session: AuthSession | null): session is AuthSession & { authenticated: true } {
  return !!session?.authenticated;
}
