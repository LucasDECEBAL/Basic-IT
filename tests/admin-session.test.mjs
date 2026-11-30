import assert from "node:assert/strict";
import { createHash, createHmac } from "node:crypto";
import { after, test } from "node:test";
import { adminCookieOptions, checkAdminPassword, createAdminSession, verifyAdminSession } from "../src/lib/server/admin-session.ts";

const originalPassword = process.env.ADMIN_PASSWORD;
const originalNodeEnv = process.env.NODE_ENV;
after(() => {
  if (originalPassword === undefined) delete process.env.ADMIN_PASSWORD;
  else process.env.ADMIN_PASSWORD = originalPassword;
  if (originalNodeEnv === undefined) delete process.env.NODE_ENV;
  else process.env.NODE_ENV = originalNodeEnv;
});

test("admin sessions reject malformed, expired and modified tokens", () => {
  process.env.ADMIN_PASSWORD = "test-admin-password";
  const token = createAdminSession();
  assert.equal(verifyAdminSession(token), true);
  assert.equal(checkAdminPassword("incorrect"), false);
  assert.equal(checkAdminPassword(process.env.ADMIN_PASSWORD), true);
  for (const invalid of [undefined, "", `${token}.extra`, `0.${"a".repeat(64)}`, `${token.split(".")[0]}.${"é".repeat(64)}`, token.replace(/.$/, "z")]) {
    assert.equal(verifyAdminSession(invalid), false);
  }
  process.env.ADMIN_PASSWORD = "replacement-password";
  assert.equal(verifyAdminSession(token), false);
});

test("an unconfigured admin cannot be authenticated with the empty signing key", () => {
  delete process.env.ADMIN_PASSWORD;
  const expiry = Date.now() + 60_000;
  const key = createHash("sha256").update("").digest();
  const signature = createHmac("sha256", key).update(`admin:${expiry}`).digest("hex");
  assert.equal(verifyAdminSession(`${expiry}.${signature}`), false);
  assert.throws(() => createAdminSession());
});

test("cookies are secure on HTTPS and in production, and work during local HTTP development", () => {
  process.env.NODE_ENV = "development";
  assert.equal(adminCookieOptions(new Request("https://basic-it.localhost")).secure, true);
  assert.equal(adminCookieOptions(new Request("http://localhost:3000")).secure, false);
  assert.equal(adminCookieOptions(new Request("https://example.test")).httpOnly, true);
  process.env.NODE_ENV = "production";
  assert.equal(adminCookieOptions(new Request("http://localhost:3000")).secure, true);
});
