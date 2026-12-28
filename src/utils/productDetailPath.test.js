import assert from "node:assert/strict";
import test from "node:test";
import { getProductDetailPath } from "./categoryUtils.js";

test("product detail paths include category, product slug, and product ID", () => {
  const path = getProductDetailPath(
    { id: 42, name: "Kırmızı Running Shoe", category_id: 8 },
    [{ id: 8, name: "Shoes", gender: "men" }],
  );

  assert.equal(path, "/shop/erkek/shoes/8/kirmizi-running-shoe/42");
});

test("product detail paths use the active matching category route", () => {
  const path = getProductDetailPath(
    { id: 42, name: "Blue Coat", category_id: 8 },
    [],
    { gender: "kadin", categoryName: "outerwear", categoryId: "8" },
  );

  assert.equal(path, "/shop/kadin/outerwear/8/blue-coat/42");
});

test("product detail paths remain valid when category metadata is unavailable", () => {
  const path = getProductDetailPath({ id: 42, name: "", category_id: 8 });

  assert.equal(path, "/shop/unisex/uncategorized/8/product/42");
});
