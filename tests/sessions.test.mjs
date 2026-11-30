import assert from "node:assert/strict";
import { test } from "node:test";
import { buildDays, studioDateTime, isSessionScheduled } from "../src/lib/sessions.ts";

test("the booking calendar follows Paris when UTC is still the previous day", () => {
  const now = new Date("2027-01-04T23:30:00Z");
  assert.equal(studioDateTime(now), "2027-01-05T00:30");
  assert.equal(buildDays(now)[0].iso, "2027-01-05");
});

test("seven consecutive dates survive daylight saving and month changes", () => {
  const days = buildDays(new Date("2027-03-26T23:30:00Z"));
  assert.deepEqual(days.map(day => day.iso), ["2027-03-27", "2027-03-28", "2027-03-29", "2027-03-30", "2027-03-31", "2027-04-01", "2027-04-02"]);
  assert.equal(days[1].closed, true);
  assert.equal(days[2].closed, false);
});

test("Saturday sessions respect opening hours and Sunday stays closed", () => {
  assert.equal(isSessionScheduled("2027-01-09", "07:15"), false);
  assert.equal(isSessionScheduled("2027-01-09", "08:15"), true);
  assert.equal(isSessionScheduled("2027-01-09", "12:15"), true);
  assert.equal(isSessionScheduled("2027-01-09", "18:00"), false);
  assert.equal(isSessionScheduled("2027-01-10", "12:15"), false);
  assert.equal(isSessionScheduled("2027-01-08", "20:00"), true);
});
