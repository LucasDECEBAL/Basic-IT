import assert from "node:assert/strict";
import { createHmac, randomUUID } from "node:crypto";
import { mkdtemp, writeFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import net from "node:net";
import { spawn } from "node:child_process";
import { test } from "node:test";
import { setTimeout as delay } from "node:timers/promises";
import { buildDays, FORMATS, PRICE, SESSION_TEMPLATES } from "../../src/lib/sessions.ts";

test("production HTTP routes: authentication, availability, Stripe webhooks and admin actions", { timeout: 30_000 }, async (t) => {
  const directory = await mkdtemp(path.join(tmpdir(), "basic-it-http-"));
  const file = path.join(directory, "bookings.json");
  const port = await new Promise((resolve, reject) => {
    const socket = net.createServer();
    socket.once("error", reject);
    socket.listen(0, "127.0.0.1", () => {
      const port = socket.address().port;
      socket.close(() => resolve(port));
    });
  });
  const base = `http://127.0.0.1:${port}`;
  const day = buildDays().find((day, index) => index > 0 && !day.closed);
  const template = SESSION_TEMPLATES[0];
  const format = FORMATS[template.format];
  const booking = {
    id: randomUUID(), code: "BIT-TEST-HTTP", slotId: `${day.iso}-0`,
    dateIso: day.iso, dateLong: day.weekdayLong, time: template.time,
    format: template.format, course: format.name, coach: format.coach,
    duration: format.duration, price: PRICE, name: "Client Test",
    email: "client@example.test", phone: "0600000000", status: "pending",
    createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(),
    expiresAt: new Date(Date.now() + 60_000).toISOString(),
    stripeSessionId: "cs_test_http", stripePaymentIntentId: null,
  };
  await writeFile(file, JSON.stringify({ version: 1, bookings: [booking] }));
  const password = randomUUID();
  const webhookSecret = "whsec_local_integration_test";
  const child = spawn(process.execPath, ["node_modules/next/dist/bin/next", "start", "--hostname", "127.0.0.1", "-p", String(port)], {
    env: { ...process.env, ADMIN_PASSWORD: password, BOOKINGS_FILE: file,
      STRIPE_SECRET_KEY: "sk_test_local_integration", STRIPE_WEBHOOK_SECRET: webhookSecret,
      SMTP_HOST: "", SMTP_FROM: "", NEXT_TELEMETRY_DISABLED: "1" },
    stdio: ["ignore", "pipe", "pipe"],
  });
  let logs = "";
  child.stdout.on("data", chunk => { logs += chunk; });
  child.stderr.on("data", chunk => { logs += chunk; });
  t.after(async () => {
    if (child.exitCode === null) {
      const exit = new Promise(resolve => child.once("exit", resolve));
      child.kill();
      await exit;
    }
    await rm(directory, { recursive: true, force: true });
  });
  const request = (url, options) => fetch(`${base}${url}`, options);
  let ready = false;
  for (let i = 0; i < 60; i += 1) {
    if (child.exitCode !== null) assert.fail(logs);
    try { if ((await request("/api/bookings")).ok) { ready = true; break; } } catch {}
    await delay(100);
  }
  assert.equal(ready, true, logs);

  const publicResponse = await request("/api/bookings");
  assert.deepEqual(await publicResponse.json(), { slots: { [booking.slotId]: 1 } });
  assert.match(publicResponse.headers.get("cache-control"), /no-store/);
  assert.equal((await request("/api/admin/bookings")).status, 401);
  assert.equal((await request("/admin", { redirect: "manual" })).status, 307);

  const login = await request("/api/admin/login", {
    method: "POST", body: JSON.stringify({ password }),
    headers: { "Content-Type": "application/json" },
  });
  assert.equal(login.status, 200);
  const cookie = login.headers.get("set-cookie").split(";")[0];
  assert.match(login.headers.get("set-cookie"), /HttpOnly/i);
  assert.equal((await request("/admin", { headers: { cookie } })).status, 200);
  assert.equal((await request("/api/admin/bookings", { method: "DELETE", headers: { cookie } })).status, 409);
  assert.equal((await request(`/api/admin/bookings/${booking.id}`, { method: "DELETE", headers: { cookie } })).status, 409);
  assert.equal((await request("/api/admin/bookings", { headers: { cookie: `basic-it-admin=${Date.now() + 60_000}.${"é".repeat(64)}` } })).status, 401);

  const invalidCheckout = await request("/api/checkout", {
    method: "POST", headers: { "Content-Type": "application/json" }, body: "{}",
  });
  assert.equal(invalidCheckout.status, 400);
  const body = JSON.stringify({ id: "evt_test_http", object: "event", type: "checkout.session.completed",
    data: { object: { id: booking.stripeSessionId, payment_status: "paid", metadata: { bookingId: booking.id }, payment_intent: "pi_test_http" } } });
  const timestamp = Math.floor(Date.now() / 1000);
  const signature = createHmac("sha256", webhookSecret).update(`${timestamp}.${body}`).digest("hex");
  const webhook = () => request("/api/stripe/webhook", {
    method: "POST", headers: { "stripe-signature": `t=${timestamp},v1=${signature}` }, body,
  });
  assert.equal((await webhook()).status, 200);
  assert.equal((await webhook()).status, 200);
  const confirmed = await (await request(`/api/reservations/${booking.id}`)).json();
  assert.equal(confirmed.booking.status, "confirmed");
  assert.equal((await (await request("/api/admin/bookings", { headers: { cookie } })).json()).bookings.length, 1);
  assert.equal((await request("/api/stripe/webhook", { method: "POST", body })).status, 400);
  assert.equal((await request(`/api/admin/bookings/${booking.id}`, { method: "DELETE", headers: { cookie } })).status, 200);
  assert.deepEqual(await (await request("/api/bookings")).json(), { slots: {} });
  assert.equal((await request(`/api/reservations/${booking.id}`)).status, 404);
  const logout = await request("/api/admin/logout", { method: "POST", headers: { cookie }, redirect: "manual" });
  assert.equal(logout.status, 303);
  assert.match(logout.headers.get("set-cookie"), /Max-Age=0/i);
});
