import assert from "node:assert/strict";
import test from "node:test";
import apiClient from "../../services/apiClient.js";
import productReducer from "../reducers/productReducer.js";
import { fetchProduct } from "./productActions.js";

function runThunk(productId) {
  let state = { product: productReducer(undefined, {}) };
  const dispatch = (action) => {
    state = { product: productReducer(state.product, action) };
    return action;
  };
  return {
    getState: () => state,
    result: fetchProduct(productId)(dispatch, () => state),
  };
}

test("fetchProduct loads the API product into the product reducer", async () => {
  const originalGet = apiClient.get;
  let requestedPath;
  apiClient.get = async (path) => {
    requestedPath = path;
    return { data: { id: 42, name: "Blue Coat", images: [] } };
  };

  try {
    const request = runThunk("42");
    const product = await request.result;
    assert.equal(requestedPath, "/products/42");
    assert.equal(product.name, "Blue Coat");
    assert.equal(request.getState().product.productDetail.name, "Blue Coat");
    assert.equal(request.getState().product.productDetailFetchState, "FETCHED");
  } finally {
    apiClient.get = originalGet;
  }
});

test("fetchProduct reports invalid IDs without making an API request", async () => {
  const originalGet = apiClient.get;
  apiClient.get = async () => {
    throw new Error("The API should not be called for an invalid ID.");
  };

  try {
    const request = runThunk("not-a-product");
    await assert.rejects(request.result, /URL is invalid/);
    assert.equal(request.getState().product.productDetail, null);
    assert.equal(request.getState().product.productDetailFetchState, "ERROR");
    assert.match(request.getState().product.productDetailError, /URL is invalid/);
  } finally {
    apiClient.get = originalGet;
  }
});

test("fetchProduct stores an API error for the detail page", async () => {
  const originalGet = apiClient.get;
  apiClient.get = async () => {
    const error = new Error("Product is unavailable.");
    error.response = { data: { message: "Product not found." } };
    throw error;
  };

  try {
    const request = runThunk(42);
    await assert.rejects(request.result, /Product is unavailable/);
    assert.equal(request.getState().product.productDetailFetchState, "ERROR");
    assert.equal(request.getState().product.productDetailError, "Product not found.");
  } finally {
    apiClient.get = originalGet;
  }
});
