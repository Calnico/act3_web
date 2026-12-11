import { test } from "node:test";
import assert from "node:assert/strict";
// Node 24 executes this TypeScript module directly; the tested rules are also used by the API.
import { purchaseSchema, reservationSchema } from "../src/lib/validation.ts";
test("purchase rejects fractional, negative and excessive quantities", () => {
  for (const quantity of [0, -1, 1.5, 21])
    assert.equal(
      purchaseSchema.safeParse({ bookId: 1, quantity }).success,
      false,
    );
  assert.equal(
    purchaseSchema.safeParse({ bookId: 1, quantity: 2 }).success,
    true,
  );
});
test("reservation enforces future dates and duration boundaries", () => {
  const start = Date.now() + 3600000;
  const data = (duration) => ({
    spaceId: 1,
    startsAt: new Date(start).toISOString(),
    endsAt: new Date(start + duration).toISOString(),
  });
  for (const duration of [-1, 0, 1799999, 28800001])
    assert.equal(reservationSchema.safeParse(data(duration)).success, false);
  for (const duration of [1800000, 28800000])
    assert.equal(reservationSchema.safeParse(data(duration)).success, true);
  assert.equal(
    reservationSchema.safeParse({
      ...data(1800000),
      startsAt: new Date(0).toISOString(),
    }).success,
    false,
  );
});
