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

const initialState = {
  categories: [],
  categoriesFetchState: "NOT_FETCHED",
  categoriesError: null,
  productList: [],
  productDetail: null,
  productDetailFetchState: "NOT_FETCHED",
  productDetailError: null,
  productDetailRequestId: 0,
  total: 0,
  limit: 25,
  offset: 0,
  filter: "",
  fetchState: "NOT_FETCHED",
  fetchError: null,
  fetchRequestId: 0,
};

export default function productReducer(state = initialState, action) {
  switch (action.type) {
    case SET_CATEGORIES: return { ...state, categories: action.payload };
    case SET_CATEGORIES_FETCH_STATE: return { ...state, categoriesFetchState: action.payload };
    case SET_CATEGORIES_ERROR: return { ...state, categoriesError: action.payload };
    case SET_PRODUCT_LIST: return { ...state, productList: action.payload };
    case SET_PRODUCT_DETAIL: return { ...state, productDetail: action.payload };
    case SET_PRODUCT_DETAIL_FETCH_STATE: return { ...state, productDetailFetchState: action.payload };
    case SET_PRODUCT_DETAIL_ERROR: return { ...state, productDetailError: action.payload };
    case SET_PRODUCT_DETAIL_REQUEST_ID: return { ...state, productDetailRequestId: action.payload };
    case SET_TOTAL: return { ...state, total: action.payload };
    case SET_FETCH_STATE: return { ...state, fetchState: action.payload };
    case SET_FETCH_ERROR: return { ...state, fetchError: action.payload };
    case SET_FETCH_REQUEST_ID: return { ...state, fetchRequestId: action.payload };
    case SET_LIMIT: return { ...state, limit: action.payload };
    case SET_OFFSET: return { ...state, offset: action.payload };
    case SET_FILTER: return { ...state, filter: action.payload };
    default: return state;
  }
}
