import { afterAll, expect, test } from "bun:test";

const previousAdminPassword = process.env.ADMIN_PASSWORD;
const adminPassword = "admin-test-password";
process.env.ADMIN_PASSWORD = adminPassword;

const auth = await import("../src/lib/server/admin-auth");

afterAll(() => {
  if (previousAdminPassword === undefined) {
    delete process.env.ADMIN_PASSWORD;
  } else {
    process.env.ADMIN_PASSWORD = previousAdminPassword;
  }
});

test("verifyAdminSession accepte une session valide", () => {
  expect(auth.verifyAdminSession(auth.createAdminSession())).toBe(true);
});

test("verifyAdminSession refuse une signature altérée", () => {
  const session = auth.createAdminSession();
  const [expiresAt, signature] = session.split(".");
  const replacement = signature[0] === "0" ? "1" : "0";
  const alteredSignature = `${replacement}${signature.slice(1)}`;

  expect(auth.verifyAdminSession(`${expiresAt}.${alteredSignature}`)).toBe(false);
});

test("verifyAdminSession refuse une session expirée", () => {
  const expiredSession = `${Date.now() - 1_000}.${"0".repeat(64)}`;

  expect(auth.verifyAdminSession(expiredSession)).toBe(false);
});

test("checkAdminPassword refuse un mauvais mot de passe", () => {
  expect(auth.isAdminConfigured()).toBe(true);
  expect(auth.checkAdminPassword("mauvais-mot-de-passe")).toBe(false);
});
