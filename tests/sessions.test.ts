import { expect, test } from "bun:test";

import { buildDays, CAPACITY, demoBooked, SESSION_TEMPLATES } from "../src/lib/sessions";

test("buildDays renvoie sept journées consécutives", () => {
  const days = buildDays();

  expect(days).toHaveLength(7);

  for (let index = 1; index < days.length; index += 1) {
    const previous = new Date(`${days[index - 1].iso}T12:00:00`);
    const current = new Date(`${days[index].iso}T12:00:00`);
    const expected = new Date(previous);
    expected.setDate(expected.getDate() + 1);

    expect(current.getTime()).toBe(expected.getTime());
  }
});

test("buildDays marque uniquement les dimanches comme fermés", () => {
  for (const day of buildDays()) {
    const weekday = new Date(`${day.iso}T12:00:00`).getDay();

    expect(day.closed).toBe(weekday === 0);
  }
});

test("demoBooked est déterministe et reste dans les limites de capacité", () => {
  const days = buildDays();

  for (const day of days) {
    for (let slotIndex = 0; slotIndex < SESSION_TEMPLATES.length; slotIndex += 1) {
      const booked = demoBooked(day.iso, slotIndex);

      expect(booked).toBe(demoBooked(day.iso, slotIndex));
      expect(booked).toBeGreaterThanOrEqual(0);
      expect(booked).toBeLessThanOrEqual(CAPACITY);
    }
  }
});
