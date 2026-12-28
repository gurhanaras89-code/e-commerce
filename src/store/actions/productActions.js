import {
  SET_CATEGORIES,
  SET_CATEGORIES_ERROR,
  SET_CATEGORIES_FETCH_STATE,
  SET_PRODUCT_DETAIL,
  SET_PRODUCT_DETAIL_ERROR,
  SET_PRODUCT_DETAIL_FETCH_STATE,
  SET_PRODUCT_DETAIL_REQUEST_ID,
  SET_FETCH_ERROR,
  SET_FETCH_REQUEST_ID,
  SET_FETCH_STATE,
  SET_FILTER,
  SET_LIMIT,
  SET_OFFSET,
  SET_PRODUCT_LIST,
  SET_TOTAL,
} from "../actionTypes.js";
import apiClient from "../../services/apiClient.js";
import { PRODUCTS_PER_PAGE } from "../../utils/productPagination.js";

export const setCategories = (categories) => ({ type: SET_CATEGORIES, payload: categories });
export const setCategoriesFetchState = (fetchState) => ({ type: SET_CATEGORIES_FETCH_STATE, payload: fetchState });
export const setCategoriesError = (error) => ({ type: SET_CATEGORIES_ERROR, payload: error });
export const setProductList = (productList) => ({ type: SET_PRODUCT_LIST, payload: productList });
export const setProductDetail = (product) => ({ type: SET_PRODUCT_DETAIL, payload: product });
export const setProductDetailFetchState = (fetchState) => ({ type: SET_PRODUCT_DETAIL_FETCH_STATE, payload: fetchState });
export const setProductDetailError = (error) => ({ type: SET_PRODUCT_DETAIL_ERROR, payload: error });
export const setProductDetailRequestId = (requestId) => ({ type: SET_PRODUCT_DETAIL_REQUEST_ID, payload: requestId });
export const setTotal = (total) => ({ type: SET_TOTAL, payload: total });
export const setFetchState = (fetchState) => ({ type: SET_FETCH_STATE, payload: fetchState });
export const setFetchError = (error) => ({ type: SET_FETCH_ERROR, payload: error });
export const setFetchRequestId = (requestId) => ({ type: SET_FETCH_REQUEST_ID, payload: requestId });
export const setLimit = (limit) => ({ type: SET_LIMIT, payload: limit });
export const setOffset = (offset) => ({ type: SET_OFFSET, payload: offset });
export const setFilter = (filter) => ({ type: SET_FILTER, payload: filter });

let categoriesRequest = null;
let nextProductsRequestId = 0;
let nextProductDetailRequestId = 0;
const productsRequests = new Map();

export const fetchProduct = (productId) => (dispatch, getState) => {
  const id = Number(productId);
  const requestId = ++nextProductDetailRequestId;
  dispatch(setProductDetailRequestId(requestId));
  dispatch(setProductDetail(null));
  dispatch(setProductDetailError(null));

  if (!Number.isSafeInteger(id) || id <= 0) {
    const error = new Error("This product URL is invalid.");
    dispatch(setProductDetailFetchState("ERROR"));
    dispatch(setProductDetailError(error.message));
    return Promise.reject(error);
  }

  dispatch(setProductDetailFetchState("FETCHING"));
  return apiClient.get(`/products/${id}`)
    .then(({ data }) => {
      const product = data?.product ?? data;
      if (!product || typeof product !== "object" || Array.isArray(product) || product.id == null) {
        throw new Error("The product response has an invalid format.");
      }

      if (getState().product.productDetailRequestId === requestId) {
        dispatch(setProductDetail(product));
        dispatch(setProductDetailFetchState("FETCHED"));
      }
      return product;
    })
    .catch((error) => {
      if (getState().product.productDetailRequestId === requestId) {
        const message = error.response?.data?.message || error.message || "Unable to load this product.";
        dispatch(setProductDetailError(message));
        dispatch(setProductDetailFetchState("ERROR"));
      }
      throw error;
    });
};

export const fetchCategories = () => (dispatch, getState) => {
  const { categories, categoriesFetchState } = getState().product;
  if (categoriesFetchState === "FETCHED") return Promise.resolve(categories);
  if (categoriesRequest) return categoriesRequest;

  dispatch(setCategoriesFetchState("FETCHING"));
  dispatch(setCategoriesError(null));

  categoriesRequest = apiClient.get("/categories")
    .then(({ data }) => {
      const fetchedCategories = Array.isArray(data) ? data : data?.categories;
      if (!Array.isArray(fetchedCategories)) {
        throw new Error("The categories response was not a list.");
      }

      dispatch(setCategories(fetchedCategories));
      dispatch(setCategoriesFetchState("FETCHED"));
      return fetchedCategories;
    })
    .catch((error) => {
      dispatch(setCategoriesFetchState("ERROR"));
      dispatch(setCategoriesError(error.message || "Unable to load categories."));
      throw error;
    })
    .finally(() => {
      categoriesRequest = null;
    });

  return categoriesRequest;
};

export const fetchProducts = (params = {}) => (dispatch, getState) => {
  const requestParams = {
    ...params,
    limit: Number.isInteger(Number(params.limit)) && Number(params.limit) > 0
      ? Math.min(Number(params.limit), PRODUCTS_PER_PAGE)
      : PRODUCTS_PER_PAGE,
    offset: Number.isInteger(Number(params.offset)) && Number(params.offset) >= 0 ? Number(params.offset) : 0,
  };
  const requestKey = JSON.stringify(
    Object.fromEntries(Object.entries(requestParams).sort(([left], [right]) => left.localeCompare(right))),
  );
  const inFlightRequest = productsRequests.get(requestKey);
  if (inFlightRequest && getState().product.fetchRequestId === inFlightRequest.requestId) {
    return inFlightRequest.promise;
  }

  const requestId = ++nextProductsRequestId;
  dispatch(setFetchRequestId(requestId));
  dispatch(setLimit(requestParams.limit));
  dispatch(setOffset(requestParams.offset));

  dispatch(setFetchState("FETCHING"));
  dispatch(setFetchError(null));

  const request = {
    requestId,
    promise: apiClient.get("/products", { params: requestParams })
      .then(({ data }) => {
        if (!Array.isArray(data.products) || typeof data.total !== "number") {
          throw new Error("The products response has an invalid format.");
        }

        if (getState().product.fetchRequestId === requestId) {
          dispatch(setProductList(data.products));
          dispatch(setTotal(data.total));
          dispatch(setFetchState("FETCHED"));
        }
        return data.products;
      })
      .catch((error) => {
        if (getState().product.fetchRequestId === requestId) {
          const message = error.response?.data?.message || error.message || "Unable to load products.";
          dispatch(setFetchError(message));
          dispatch(setFetchState("ERROR"));
        }
        throw error;
      })
      .finally(() => {
        if (productsRequests.get(requestKey) === request) productsRequests.delete(requestKey);
      }),
  };

  productsRequests.set(requestKey, request);
  return request.promise;
};
