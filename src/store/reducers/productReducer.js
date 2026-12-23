import {
  SET_CATEGORIES,
  SET_CATEGORIES_ERROR,
  SET_CATEGORIES_FETCH_STATE,
  SET_FETCH_ERROR,
  SET_FETCH_REQUEST_ID,
  SET_FETCH_STATE,
  SET_FILTER,
  SET_LIMIT,
  SET_OFFSET,
  SET_PRODUCT_LIST,
  SET_TOTAL,
} from "../actionTypes";

const initialState = {
  categories: [],
  categoriesFetchState: "NOT_FETCHED",
  categoriesError: null,
  productList: [],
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
