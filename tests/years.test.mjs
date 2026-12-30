import { test } from "node:test";
import assert from "node:assert/strict";
import { archiveYears, validYear, daysOfYear, cover, coverTint } from "../src/lib/years.ts";

test("the next edition opens at midnight UTC without a new build", () => {
  const before = new Date("2026-12-31T23:59:59.999Z");
  const after = new Date("2027-01-01T00:00:00Z");
  assert.deepEqual(archiveYears(before), [2026, 2025]);
  assert.equal(validYear("2027", before), null);
  assert.deepEqual(archiveYears(after), [2027, 2026, 2025]);
  assert.equal(validYear("2027", after), 2027);
  assert.equal(validYear("2026", after), 2026);
});

test("invalid years cannot trigger GitHub requests", () => {
  for (const value of ["2024", "2028", "2026.0", " 2026", "jobs", "02026", "NaN", ""]) {
    assert.equal(validYear(value, new Date("2027-06-23")), null);
  }
});

test("calendar handles leap years and keeps December 31", () => {
  assert.equal(daysOfYear(2027).length, 365);
  const dates = daysOfYear(2028);
  assert.equal(dates.length, 366);
  assert.equal(dates[59].toISOString().slice(0, 10), "2028-02-29");
  assert.equal(dates.at(-1).toISOString().slice(0, 10), "2028-12-31");
});

test("future editions get a cover and a fresh palette", () => {
  const years = archiveYears(new Date("2034-01-01"));
  const covers = years.map((year) => cover(year) + coverTint(year));
  assert.equal(new Set(covers).size, years.length);
});
