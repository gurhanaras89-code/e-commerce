import assert from "node:assert/strict";
import test from "node:test";
import { calculateOrderSummary, formatTurkishLira } from "./orderSummary.js";

test("calculates selected-item subtotal and 10 TL standard shipping", () => {
  const summary = calculateOrderSummary([
    { price: 12.5, quantity: 2 },
    { price: 40, quantity: 1, selected: false },
  ]);

  assert.deepEqual(summary, {
    subtotal: 25,
    shipping: 10,
    shippingDiscount: 0,
    total: 35,
  });
});

test("waives shipping when selected items reach 150 TL", () => {
  const summary = calculateOrderSummary([
    { price: 75, quantity: 2 },
  ]);

  assert.deepEqual(summary, {
    subtotal: 150,
    shipping: 10,
    shippingDiscount: 10,
    total: 150,
  });
});

test("does not waive shipping below the 150 TL threshold", () => {
  const summary = calculateOrderSummary([
    { price: 149.99, quantity: 1 },
  ]);

  assert.deepEqual(summary, {
    subtotal: 149.99,
    shipping: 10,
    shippingDiscount: 0,
    total: 159.99,
  });
});

test("does not charge shipping when no products are selected", () => {
  const summary = calculateOrderSummary([
    { price: 25, quantity: 1, selected: false },
  ]);

  assert.deepEqual(summary, {
    subtotal: 0,
    shipping: 0,
    shippingDiscount: 0,
    total: 0,
  });
});

test("formats prices in Turkish lira", () => {
  assert.equal(formatTurkishLira(1234.5), "₺1.234,50");
});
