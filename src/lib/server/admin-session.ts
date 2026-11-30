import "server-only";

import { createHash, createHmac, timingSafeEqual } from "node:crypto";

export const ADMIN_COOKIE = "basic-it-admin";
const SESSION_DURATION_MS = 8 * 60 * 60 * 1000;

function adminPassword() {
  return process.env.ADMIN_PASSWORD?.trim() ?? "";
}

export function isAdminConfigured() {
  return adminPassword().length >= 8;
}

function sign(value: string) {
  const key = createHash("sha256").update(adminPassword()).digest();
  return createHmac("sha256", key).update(value).digest("hex");
}

export function checkAdminPassword(candidate: string) {
  const actual = createHash("sha256").update(candidate).digest();
  const expected = createHash("sha256").update(adminPassword()).digest();
  return isAdminConfigured() && timingSafeEqual(actual, expected);
}

export function createAdminSession() {
  if (!isAdminConfigured()) throw new Error("ADMIN_PASSWORD non configuré.");
  const expiresAt = Date.now() + SESSION_DURATION_MS;
  return `${expiresAt}.${sign(`admin:${expiresAt}`)}`;
}

export function verifyAdminSession(value: string | undefined) {
  if (!isAdminConfigured() || !value) return false;
  const match = /^(\d{13})\.([a-f0-9]{64})$/.exec(value);
  if (!match) return false;

  const [, expiresRaw, signature] = match;
  const expiresAt = Number(expiresRaw);
  if (expiresAt <= Date.now()) return false;

  return timingSafeEqual(
    Buffer.from(signature, "hex"),
    Buffer.from(sign(`admin:${expiresAt}`), "hex"),
  );
}

export function adminCookieOptions(request: Request) {
  return {
    httpOnly: true,
    sameSite: "lax" as const,
    secure: new URL(request.url).protocol === "https:",
    path: "/",
    maxAge: Math.floor(SESSION_DURATION_MS / 1000),
  };
}
