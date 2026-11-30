export const ADMIN_COOKIE = "basic-it-admin";
export const ADMIN_SESSION_DURATION_MS = 8 * 60 * 60 * 1000;

export type AdminSession = {
  expiresAt: number;
  signature: string;
};

export function adminSessionMessage(expiresAt: number) {
  return `admin:${expiresAt}`;
}

export function formatAdminSession(expiresAt: number, signature: string) {
  return `${expiresAt}.${signature}`;
}

export function parseAdminSession(
  value: string | undefined,
  now: number,
): AdminSession | null {
  if (!value) return null;

  const match = /^(\d{13})\.([a-f0-9]{64})$/.exec(value);
  if (!match) return null;

  const expiresAt = Number(match[1]);
  if (expiresAt <= now) return null;

  return { expiresAt, signature: match[2] };
}
