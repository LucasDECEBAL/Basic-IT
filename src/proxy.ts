import { NextResponse, type NextRequest } from "next/server";
import {
  ADMIN_COOKIE,
  adminSessionMessage,
  parseAdminSession,
} from "@/lib/admin-session";

const encoder = new TextEncoder();

function constantTimeEqual(left: string, right: string) {
  if (left.length !== right.length) return false;
  let difference = 0;
  for (let index = 0; index < left.length; index += 1) {
    difference |= left.charCodeAt(index) ^ right.charCodeAt(index);
  }
  return difference === 0;
}

// La signature reste ici pour garder le proxy compatible avec Web Crypto, sans importer node:crypto.
async function sign(value: string, password: string) {
  const keyHash = await crypto.subtle.digest("SHA-256", encoder.encode(password));
  const key = await crypto.subtle.importKey(
    "raw",
    keyHash,
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const signature = await crypto.subtle.sign("HMAC", key, encoder.encode(value));
  return Array.from(new Uint8Array(signature))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}

async function verifySession(token: string | undefined) {
  const password = process.env.ADMIN_PASSWORD?.trim();
  if (!token || !password || password.length < 8) return false;

  const session = parseAdminSession(token, Date.now());
  if (!session) return false;

  const { expiresAt, signature } = session;
  const expected = await sign(adminSessionMessage(expiresAt), password);
  return constantTimeEqual(signature, expected);
}

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname === "/admin/login") {
    return NextResponse.next();
  }

  const token = request.cookies.get(ADMIN_COOKIE)?.value;
  if (await verifySession(token)) {
    return NextResponse.next();
  }

  const loginUrl = request.nextUrl.clone();
  loginUrl.pathname = "/admin/login";
  loginUrl.search = "";
  return NextResponse.redirect(loginUrl);
}

export const config = {
  matcher: ["/admin", "/admin/(.*)"],
};
