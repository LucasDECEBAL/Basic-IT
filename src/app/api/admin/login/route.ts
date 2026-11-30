import { NextResponse } from "next/server";
import {
  ADMIN_COOKIE,
  adminCookieOptions,
  checkAdminPassword,
  createAdminSession,
  isAdminConfigured,
} from "@/lib/server/admin-auth";

const MAX_LOGIN_FAILURES = 5;
const LOGIN_FAILURE_WINDOW_MS = 5 * 60 * 1000;
const FAILURE_DELAY_MS = 400;

type LoginFailures = {
  count: number;
  resetAt: number;
};

const loginFailures = new Map<string, LoginFailures>();

function clientIp(request: Request) {
  const forwardedFor = request.headers.get("x-forwarded-for");
  return forwardedFor?.split(",")[0]?.trim() || "unknown";
}

function currentFailures(ip: string, now: number) {
  const current = loginFailures.get(ip);
  if (!current || current.resetAt <= now) {
    loginFailures.delete(ip);
    return { count: 0, resetAt: now + LOGIN_FAILURE_WINDOW_MS };
  }
  return current;
}

function retryAfter(ip: string, now: number) {
  const failures = currentFailures(ip, now);
  if (failures.count < MAX_LOGIN_FAILURES) return 0;
  return Math.max(1, Math.ceil((failures.resetAt - now) / 1000));
}

function recordFailure(ip: string, now: number) {
  const failures = currentFailures(ip, now);
  failures.count += 1;
  loginFailures.set(ip, failures);
  return failures.count > MAX_LOGIN_FAILURES;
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

  const ip = clientIp(request);
  const now = Date.now();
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
      return rateLimitResponse(retryAfter(ip, Date.now()));
    }
    return NextResponse.json(
      { error: "Mot de passe incorrect." },
      { status: 401 },
    );
  }

  loginFailures.delete(ip);
  const response = NextResponse.json({ ok: true });
  response.cookies.set(ADMIN_COOKIE, createAdminSession(), adminCookieOptions());
  return response;
}
