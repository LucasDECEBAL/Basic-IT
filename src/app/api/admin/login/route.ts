import { NextResponse } from "next/server";
import {
  ADMIN_COOKIE,
  adminCookieOptions,
  checkAdminPassword,
  createAdminSession,
  isAdminConfigured,
} from "@/lib/server/admin-auth";

const MAX_LOGIN_FAILURES = 5;
const MAX_TRACKED_IPS = 10_000;
const LOGIN_FAILURE_WINDOW_MS = 5 * 60 * 1000;
const FAILURE_DELAY_MS = 400;

const loginFailures = new Map<string, number[]>();

function clientIp(request: Request) {
  const forwardedFor = request.headers.get("x-forwarded-for");
  return forwardedFor?.split(",")[0]?.trim() || "unknown";
}

function pruneExpiredFailures(now: number) {
  const cutoff = now - LOGIN_FAILURE_WINDOW_MS;
  for (const [ip, failures] of loginFailures) {
    const latest = failures[failures.length - 1];
    if (latest === undefined || latest <= cutoff) {
      loginFailures.delete(ip);
    }
  }
}

function currentFailures(ip: string, now: number) {
  const cutoff = now - LOGIN_FAILURE_WINDOW_MS;
  const recent = (loginFailures.get(ip) ?? []).filter((at) => at > cutoff);
  if (recent.length === 0) {
    loginFailures.delete(ip);
  } else {
    loginFailures.set(ip, recent);
  }
  return recent;
}

function retryAfter(ip: string, now: number) {
  const failures = currentFailures(ip, now);
  if (failures.length < MAX_LOGIN_FAILURES) return 0;
  return Math.max(
    1,
    Math.ceil((failures[0] + LOGIN_FAILURE_WINDOW_MS - now) / 1000),
  );
}

function recordFailure(ip: string, now: number) {
  const failures = currentFailures(ip, now);
  if (failures.length >= MAX_LOGIN_FAILURES) return true;

  if (!loginFailures.has(ip) && loginFailures.size >= MAX_TRACKED_IPS) {
    const oldestIp = loginFailures.keys().next().value;
    if (oldestIp !== undefined) loginFailures.delete(oldestIp);
  }

  failures.push(now);
  loginFailures.set(ip, failures);
  return false;
}

function rateLimitResponse(seconds: number) {
  return NextResponse.json(
    { error: "Trop de tentatives de connexion. Réessayez dans quelques minutes." },
    { status: 429, headers: { "Retry-After": String(seconds) } },
  );
}

export async function POST(request: Request) {
  if (!isAdminConfigured()) {
    return NextResponse.json(
      { error: "ADMIN_PASSWORD n'est pas configuré sur ce serveur." },
      { status: 503 },
    );
  }

  const now = Date.now();
  pruneExpiredFailures(now);
  const ip = clientIp(request);
  const wait = retryAfter(ip, now);
  if (wait > 0) {
    return rateLimitResponse(wait);
  }

  const body = (await request.json().catch(() => null)) as
    | { password?: unknown }
    | null;
  const password = typeof body?.password === "string" ? body.password : "";

  if (!checkAdminPassword(password)) {
    const blocked = recordFailure(ip, Date.now());
    await new Promise((resolve) => setTimeout(resolve, FAILURE_DELAY_MS));
    if (blocked) {
      const retry = retryAfter(ip, Date.now());
      if (retry > 0) return rateLimitResponse(retry);
    }
    return NextResponse.json(
      { error: "Mot de passe incorrect." },
      { status: 401 },
    );
  }

  loginFailures.delete(ip);
  const response = NextResponse.json({ ok: true });
  response.cookies.set(ADMIN_COOKIE, createAdminSession(), adminCookieOptions(request));
  return response;
}
