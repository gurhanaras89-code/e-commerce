import assert from "node:assert/strict";
import test from "node:test";
import {
  getCurrentProductPage,
  getProductPageOffset,
  getProductPageCount,
  getProductPagination,
} from "./productPagination.js";

test("product pagination defaults to the first 25 products", () => {
  assert.deepEqual(getProductPagination("?sort=rating%3Aasc"), { limit: 25, offset: 0 });
  assert.equal(getCurrentProductPage(getProductPagination("?sort=rating%3Aasc").offset), 1);
});

test("product pagination restores the active page from its URL offset", () => {
  const page = getProductPagination("?sort=rating%3Aasc&filter=dress&offset=25");
  assert.deepEqual(page, { limit: 25, offset: 25 });
  assert.equal(getCurrentProductPage(page.offset, page.limit), 2);
});

test("page button offsets advance in 25-product increments", () => {
  assert.equal(getProductPageOffset(1), 0);
  assert.equal(getProductPageOffset(2), 25);
  assert.equal(getProductPageOffset(3), 50);
});

test("product pagination normalizes invalid and unaligned URL offsets", () => {
  assert.equal(getProductPagination("?offset=-25").offset, 0);
  assert.equal(getProductPagination("?offset=invalid").offset, 0);
  assert.equal(getProductPagination("?offset=26").offset, 25);
});

test("product pagination only counts pages available from the API total", () => {
  assert.equal(getProductPageCount(0), 0);
  assert.equal(getProductPageCount(25), 1);
  assert.equal(getProductPageCount(51), 3);
});
