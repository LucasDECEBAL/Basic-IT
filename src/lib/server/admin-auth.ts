import "server-only";

import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import {
  ADMIN_COOKIE,
  ADMIN_SESSION_DURATION_MS,
  adminSessionMessage,
  formatAdminSession,
  parseAdminSession,
} from "@/lib/admin-session";

export { ADMIN_COOKIE } from "@/lib/admin-session";

function adminPassword() {
  return process.env.ADMIN_PASSWORD?.trim() ?? "";
}

export function isAdminConfigured() {
  return adminPassword().length >= 8;
}

// La signature reste ici pour utiliser node:crypto côté serveur, sans imposer cette dépendance au proxy.
function sign(value: string) {
  const key = createHash("sha256").update(adminPassword()).digest();
  return createHmac("sha256", key).update(value).digest("hex");
}

function safeEqual(left: string, right: string) {
  const a = createHash("sha256").update(left).digest();
  const b = createHash("sha256").update(right).digest();
  return timingSafeEqual(a, b);
}

export function checkAdminPassword(candidate: string) {
  return isAdminConfigured() && safeEqual(candidate, adminPassword());
}

export function createAdminSession() {
  const expiresAt = Date.now() + ADMIN_SESSION_DURATION_MS;
  return formatAdminSession(expiresAt, sign(adminSessionMessage(expiresAt)));
}

export function verifyAdminSession(value: string | undefined) {
  const session = parseAdminSession(value, Date.now());
  if (!session) return false;

  const { expiresAt, signature } = session;
  const expected = sign(adminSessionMessage(expiresAt));
  if (signature.length !== expected.length) return false;

  return timingSafeEqual(Buffer.from(signature), Buffer.from(expected));
}

export async function isAdminRequest() {
  const store = await cookies();
  return verifyAdminSession(store.get(ADMIN_COOKIE)?.value);
}

export function adminCookieOptions() {
  return {
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: Math.floor(ADMIN_SESSION_DURATION_MS / 1000),
  };
}
