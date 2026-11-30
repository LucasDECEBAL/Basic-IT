import { afterEach, beforeEach, expect, test } from "bun:test";
import { randomUUID } from "node:crypto";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";

import type { CreateBookingInput } from "../src/lib/server/booking-store";
import { buildDays, CAPACITY, demoBooked } from "../src/lib/sessions";

type BookingStore = typeof import("../src/lib/server/booking-store");

let store: BookingStore;
let temporaryDirectory: string;
let previousBookingsFile: string | undefined;

beforeEach(async () => {
  previousBookingsFile = process.env.BOOKINGS_FILE;
  temporaryDirectory = await mkdtemp(path.join(tmpdir(), "basic-it-booking-store-"));
  process.env.BOOKINGS_FILE = path.join(temporaryDirectory, "bookings.json");
  store = (await import(
    `../src/lib/server/booking-store.ts?test=${randomUUID()}`
  )) as BookingStore;
});

afterEach(async () => {
  if (previousBookingsFile === undefined) {
    delete process.env.BOOKINGS_FILE;
  } else {
    process.env.BOOKINGS_FILE = previousBookingsFile;
  }
  await rm(temporaryDirectory, { recursive: true, force: true });
});

function nextOpenDate() {
  const day = buildDays().slice(1).find((candidate) => !candidate.closed);
  if (!day) throw new Error("Aucune date ouverte trouvée.");
  return day.iso;
}

function nextSunday() {
  const day = buildDays().find((candidate) => candidate.closed);
  if (!day) throw new Error("Aucun dimanche trouvé.");
  return day.iso;
}

function bookingInput(overrides: Partial<CreateBookingInput> = {}): CreateBookingInput {
  return {
    dateIso: nextOpenDate(),
    time: "07:15",
    name: "Camille Test",
    email: "camille@example.com",
    phone: "0612345678",
    ...overrides,
  };
}

test("createPendingBooking enregistre une réservation visible par listBookings", async () => {
  const booking = await store.createPendingBooking(bookingInput());

  expect(booking.status).toBe("pending");
  expect(booking.expiresAt).toBeDefined();
  expect(await store.listBookings()).toEqual([booking]);
});

test("createPendingBooking refuse un nom, un email ou un téléphone invalide", async () => {
  await expect(
    store.createPendingBooking(bookingInput({ name: "A" })),
  ).rejects.toMatchObject({
    code: "INVALID",
    message: "Indiquez un nom complet valide.",
    status: 400,
  });
  await expect(
    store.createPendingBooking(bookingInput({ email: "email-invalide" })),
  ).rejects.toMatchObject({
    code: "INVALID",
    message: "Indiquez un email valide.",
    status: 400,
  });
  await expect(
    store.createPendingBooking(bookingInput({ phone: "123" })),
  ).rejects.toMatchObject({
    code: "INVALID",
    message: "Indiquez un téléphone valide.",
    status: 400,
  });
});

test("createPendingBooking refuse un créneau le dimanche", async () => {
  await expect(
    store.createPendingBooking(bookingInput({ dateIso: nextSunday() })),
  ).rejects.toMatchObject({
    code: "INVALID",
    message: "Le studio est fermé le dimanche.",
    status: 400,
  });
});

test("createPendingBooking refuse un créneau une fois la capacité atteinte", async () => {
  const dateIso = nextOpenDate();
  const slotIndex = 0;
  const baseline = demoBooked(dateIso, slotIndex);
  const seatsToBook = CAPACITY - baseline;

  for (let index = 0; index < seatsToBook; index += 1) {
    await store.createPendingBooking(bookingInput({ dateIso }));
  }

  await expect(store.createPendingBooking(bookingInput({ dateIso }))).rejects.toMatchObject({
    code: "SLOT_FULL",
    message: "Ce créneau est complet.",
    status: 409,
  });

  const counts = await store.getAvailabilityCounts();
  expect(counts[`${dateIso}-${slotIndex}`] ?? 0).toBe(seatsToBook);
});

test("une réservation pending expirée n'est plus comptée dans les disponibilités", async () => {
  const booking = await store.createPendingBooking(bookingInput(), -1);

  expect(new Date(booking.expiresAt ?? "").getTime()).toBeLessThan(Date.now());

  const counts = await store.getAvailabilityCounts();
  expect(counts[booking.slotId] ?? 0).toBe(0);
  expect(await store.listBookings()).toHaveLength(0);
  expect((await store.getBookingById(booking.id))?.status).toBe("expired");
});

test("confirmBookingBySession confirme une réservation puis reste idempotent", async () => {
  const booking = await store.createPendingBooking(bookingInput());
  const sessionId = "cs_test_confirmation";
  const paymentIntentId = "pi_test_confirmation";
  await store.attachStripeSession(booking.id, sessionId);

  const first = await store.confirmBookingBySession(sessionId, paymentIntentId, booking.id);

  expect(first.newlyConfirmed).toBe(true);
  expect(first.booking?.status).toBe("confirmed");
  expect(first.booking?.expiresAt).toBe(null);
  expect(first.booking?.stripeSessionId).toBe(sessionId);
  expect(first.booking?.stripePaymentIntentId).toBe(paymentIntentId);

  const second = await store.confirmBookingBySession(sessionId, paymentIntentId, booking.id);

  expect(second.newlyConfirmed).toBe(false);
  expect(second.booking).toEqual(first.booking);
});

test("expireBookingBySession libère une réservation pending", async () => {
  const booking = await store.createPendingBooking(bookingInput());
  const sessionId = "cs_test_expiration";
  await store.attachStripeSession(booking.id, sessionId);

  const expired = await store.expireBookingBySession(sessionId, booking.id);

  expect(expired?.status).toBe("expired");
  expect((await store.getAvailabilityCounts())[booking.slotId] ?? 0).toBe(0);
  expect(await store.listBookings()).toHaveLength(0);
});

test("deleteBooking refuse de supprimer une réservation pending", async () => {
  const booking = await store.createPendingBooking(bookingInput());

  await expect(store.deleteBooking(booking.id)).rejects.toMatchObject({
    code: "INVALID",
    message: "Cette réservation attend un paiement. Elle se libérera automatiquement.",
    status: 409,
  });
  expect(await store.listBookings()).toEqual([booking]);
});

test("clearBookings est bloqué lorsqu'une réservation pending existe", async () => {
  const booking = await store.createPendingBooking(bookingInput());

  await expect(store.clearBookings()).rejects.toMatchObject({
    code: "INVALID",
    message: "Des paiements sont en attente. Attendez leur confirmation ou leur expiration.",
    status: 409,
  });
  expect(await store.listBookings()).toEqual([booking]);
});
