import {
  ADD_TO_CART,
  DECREMENT_CART_ITEM,
  INCREMENT_CART_ITEM,
  REMOVE_CART_ITEM,
  SET_CART_ITEM_SELECTED,
  SET_ADDRESS,
  SET_CART,
  SET_PAYMENT,
} from "../actionTypes.js";

export const setCart = (cart) => ({ type: SET_CART, payload: cart });
export const addToCart = (product) => ({ type: ADD_TO_CART, payload: product });
export const incrementCartItem = (productId) => ({ type: INCREMENT_CART_ITEM, payload: productId });
export const decrementCartItem = (productId) => ({ type: DECREMENT_CART_ITEM, payload: productId });
export const removeCartItem = (productId) => ({ type: REMOVE_CART_ITEM, payload: productId });
export const setCartItemSelected = (productId, selected) => ({
  type: SET_CART_ITEM_SELECTED,
  payload: { productId, selected },
});
export const setPayment = (payment) => ({ type: SET_PAYMENT, payload: payment });
export const setAddress = (address) => ({ type: SET_ADDRESS, payload: address });
