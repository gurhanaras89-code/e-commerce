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

const initialState = { cart: [], payment: {}, address: {} };

export default function shoppingCartReducer(state = initialState, action) {
  switch (action.type) {
    case SET_CART:
      return {
        ...state,
        cart: action.payload.map((item) => ({
          ...item,
          selected: typeof item.selected === "boolean" ? item.selected : true,
        })),
      };
    case ADD_TO_CART: {
      const product = action.payload;
      if (!product || product.id == null) return state;

      const existingItem = state.cart.find((item) => String(item.id) === String(product.id));
      return {
        ...state,
        cart: existingItem
          ? state.cart.map((item) => (
            String(item.id) === String(product.id)
              ? { ...item, quantity: (Number(item.quantity) || 1) + 1 }
              : item
          ))
          : [...state.cart, { ...product, quantity: 1, selected: true }],
      };
    }
    case INCREMENT_CART_ITEM:
      return {
        ...state,
        cart: state.cart.map((item) => (
          String(item.id) === String(action.payload)
            ? { ...item, quantity: (Number(item.quantity) || 1) + 1 }
            : item
        )),
      };
    case DECREMENT_CART_ITEM:
      return {
        ...state,
        cart: state.cart.flatMap((item) => {
          if (String(item.id) !== String(action.payload)) return [item];
          const quantity = (Number(item.quantity) || 1) - 1;
          return quantity > 0 ? [{ ...item, quantity }] : [];
        }),
      };
    case REMOVE_CART_ITEM:
      return {
        ...state,
        cart: state.cart.filter((item) => String(item.id) !== String(action.payload)),
      };
    case SET_CART_ITEM_SELECTED:
      return {
        ...state,
        cart: state.cart.map((item) => (
          String(item.id) === String(action.payload.productId)
            ? { ...item, selected: action.payload.selected }
            : item
        )),
      };
    case SET_PAYMENT: return { ...state, payment: action.payload };
    case SET_ADDRESS: return { ...state, address: action.payload };
    default: return state;
  }
}
