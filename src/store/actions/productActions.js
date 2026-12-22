import {
  SET_CATEGORIES,
  SET_CATEGORIES_ERROR,
  SET_CATEGORIES_FETCH_STATE,
  SET_FETCH_STATE,
  SET_FILTER,
  SET_LIMIT,
  SET_OFFSET,
  SET_PRODUCT_LIST,
  SET_TOTAL,
} from "../actionTypes";
import apiClient from "../../services/apiClient";

export const setCategories = (categories) => ({ type: SET_CATEGORIES, payload: categories });
export const setCategoriesFetchState = (fetchState) => ({ type: SET_CATEGORIES_FETCH_STATE, payload: fetchState });
export const setCategoriesError = (error) => ({ type: SET_CATEGORIES_ERROR, payload: error });
export const setProductList = (productList) => ({ type: SET_PRODUCT_LIST, payload: productList });
export const setTotal = (total) => ({ type: SET_TOTAL, payload: total });
export const setFetchState = (fetchState) => ({ type: SET_FETCH_STATE, payload: fetchState });
export const setLimit = (limit) => ({ type: SET_LIMIT, payload: limit });
export const setOffset = (offset) => ({ type: SET_OFFSET, payload: offset });
export const setFilter = (filter) => ({ type: SET_FILTER, payload: filter });

let categoriesRequest = null;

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
