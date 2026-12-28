import assert from "node:assert/strict";
import test from "node:test";
import shoppingCartReducer from "./shoppingCartReducer.js";
import {
  addToCart,
  decrementCartItem,
  incrementCartItem,
  removeCartItem,
} from "../actions/shoppingCartActions.js";

test("adding the same product increments its quantity without duplicating it", () => {
  const product = { id: 12, name: "Blue Coat", price: 49.99 };
  const state = shoppingCartReducer(
    shoppingCartReducer(undefined, addToCart(product)),
    addToCart({ ...product, id: "12" }),
  );

  assert.equal(state.cart.length, 1);
  assert.deepEqual(state.cart[0], { ...product, quantity: 2 });
});

test("cart quantity controls increment, decrement, and remove items", () => {
  const withItem = shoppingCartReducer(undefined, addToCart({ id: 12, name: "Blue Coat" }));
  const incremented = shoppingCartReducer(withItem, incrementCartItem(12));
  const decremented = shoppingCartReducer(incremented, decrementCartItem("12"));

  assert.equal(incremented.cart[0].quantity, 2);
  assert.equal(decremented.cart[0].quantity, 1);
  assert.deepEqual(shoppingCartReducer(decremented, decrementCartItem(12)).cart, []);

  const withTwoItems = shoppingCartReducer(withItem, addToCart({ id: 13, name: "Red Shirt" }));
  assert.deepEqual(shoppingCartReducer(withTwoItems, removeCartItem(12)).cart.map((item) => item.id), [13]);
});

test("products without an ID are not added", () => {
  const state = shoppingCartReducer(undefined, addToCart({ name: "Unidentified product" }));

  assert.deepEqual(state.cart, []);
});
