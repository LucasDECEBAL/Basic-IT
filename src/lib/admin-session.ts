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

  const parts = value.split(".");
  if (parts.length !== 2) return null;

  const [expiresRaw, signature] = parts;
  if (!expiresRaw || !signature) return null;

  const expiresAt = Number(expiresRaw);
  if (!Number.isFinite(expiresAt) || expiresAt <= now) return null;

  return { expiresAt, signature };
}
