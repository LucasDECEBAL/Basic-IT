import assert from "node:assert/strict";
import { mkdtemp, readFile, writeFile, rm, readdir } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { after, beforeEach, test } from "node:test";
import { spawnSync } from "node:child_process";
import { CAPACITY, SESSION_TEMPLATES, demoBooked } from "../src/lib/sessions.ts";

const directory = await mkdtemp(path.join(tmpdir(), "basic-it-test-"));
process.env.BOOKINGS_FILE = path.join(directory, "bookings.json");
const store = await import("../src/lib/server/booking-store.ts");
const dateIso = "2027-01-05";
const index = SESSION_TEMPLATES.findIndex((_, i) => demoBooked(dateIso, i) < CAPACITY);
const input = { dateIso, time: SESSION_TEMPLATES[index].time, name: "Client Test", email: "client@example.test", phone: "0600000000" };
const read = async () => JSON.parse(await readFile(process.env.BOOKINGS_FILE, "utf8"));
beforeEach(async (t) => {
  t.mock.timers.enable({ apis: ["Date"], now: new Date("2027-01-04T09:00:00Z").getTime() });
  await writeFile(process.env.BOOKINGS_FILE, JSON.stringify({ version: 1, bookings: [] }));
});
after(async () => { await rm(directory, { recursive: true, force: true }); });

test("past sessions, impossible dates, Sundays and invalid contacts are rejected", async () => {
  for (const invalid of [
    { dateIso: "2027-01-04", time: "07:15" },
    { dateIso: "2027-02-30" }, { dateIso: "2027-01-10" },
    { dateIso: "2027-01-09", time: "18:00" },
    { time: "10:01" }, { email: "invalid" }, { phone: "123" },
  ]) {
    await assert.rejects(store.createPendingBooking({ ...input, ...invalid }), { code: "INVALID" });
  }
  assert.equal((await read()).bookings.length, 0);
});

test("concurrent requests cannot exceed the remaining capacity", async () => {
  const results = await Promise.allSettled(Array.from({ length: 20 }, () => store.createPendingBooking(input)));
  const created = results.filter(result => result.status === "fulfilled");
  assert.equal(created.length, CAPACITY - demoBooked(dateIso, index));
  for (const result of results.filter(result => result.status === "rejected")) assert.equal(result.reason.code, "SLOT_FULL");
  assert.equal((await read()).bookings.length, created.length);
  assert.equal((await store.getAvailabilityCounts())[`${dateIso}-${index}`], created.length);
  assert.deepEqual(await readdir(directory), ["bookings.json"]);
});

test("payment confirmations are idempotent and cannot target another Stripe session", async () => {
  const booking = await store.createPendingBooking(input);
  await store.attachStripeSession(booking.id, "cs_test_original");
  assert.equal((await store.confirmBookingBySession("cs_test_other", "pi_other", booking.id)).booking, null);
  assert.equal(await store.expireBookingBySession("cs_test_other", booking.id), null);
  const result = await store.confirmBookingBySession("cs_test_original", "pi_test", booking.id);
  assert.equal(result.newlyConfirmed, true);
  assert.equal((await store.confirmBookingBySession("cs_test_original", "pi_test", booking.id)).newlyConfirmed, false);
  await store.expireBookingBySession("cs_test_original", booking.id);
  assert.equal((await store.getBookingById(booking.id)).status, "confirmed");
});

test("expired holds no longer block admin deletion or clearing", async () => {
  const booking = await store.createPendingBooking(input);
  await assert.rejects(store.deleteBooking(booking.id), { status: 409 });
  await assert.rejects(store.clearBookings(), { status: 409 });
  const data = await read();
  data.bookings[0].expiresAt = "2027-01-04T08:00:00Z";
  await writeFile(process.env.BOOKINGS_FILE, JSON.stringify(data));
  assert.equal(await store.deleteBooking(booking.id), true);
  await store.createPendingBooking(input);
  const again = await read();
  again.bookings[0].expiresAt = "2027-01-04T08:00:00Z";
  await writeFile(process.env.BOOKINGS_FILE, JSON.stringify(again));
  await store.clearBookings();
  assert.equal((await read()).bookings.length, 0);
});

test("slotIndex is persisted and legacy bookings are normalized from their time", async () => {
  const booking = await store.createBooking(input);
  assert.equal(booking.slotIndex, index);
  const data = await read();
  assert.equal(data.bookings[0].slotIndex, index);
  delete data.bookings[0].slotIndex;
  data.bookings[0].slotId = "legacy-slot";
  await writeFile(process.env.BOOKINGS_FILE, JSON.stringify(data));
  assert.equal((await store.getBookingById(booking.id)).slotIndex, index);
});

test("saved bookings survive a fresh server process", async () => {
  const booking = await store.createBooking(input);
  const child = spawnSync(process.execPath, ["--import", "./tests/register.mjs", "--input-type=module", "-e",
    'import {listBookings} from "./src/lib/server/booking-store.ts"; console.log(JSON.stringify(await listBookings()));'],
    { encoding: "utf8", env: process.env });
  assert.equal(child.status, 0, child.stderr);
  assert.equal(JSON.parse(child.stdout)[0].id, booking.id);
});
