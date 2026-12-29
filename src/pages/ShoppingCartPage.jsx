import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { FaTrashAlt } from "react-icons/fa";
import fallbackImage from "../assets/images/shopA1.png";
import Footer from "../layouts/Footer";
import Header from "../layouts/Header";
import {
  decrementCartItem,
  incrementCartItem,
  removeCartItem,
  setCartItemSelected,
} from "../store/actions/shoppingCartActions";
import ImageWithFallback from "../components/ImageWithFallback";
import { getImageUrl } from "../utils/imageUrl";
import "./ShoppingCartPage.css";

function getSellerName(product) {
  return product.store_name
    || product.storeName
    || product.seller_name
    || product.sellerName
    || product.store?.name
    || product.seller?.name
    || "Marketplace seller";
}

function ShoppingCartPage() {
  const dispatch = useDispatch();
  const cart = useSelector((state) => state.shoppingCart.cart);
  const selectedItems = cart.filter((item) => item.selected !== false);
  const itemCount = cart.reduce((total, item) => total + (Number(item.quantity) || 1), 0);
  const selectedTotal = selectedItems.reduce((total, item) => (
    total + (Number(item.price) || 0) * (Number(item.quantity) || 1)
  ), 0);
  const allSelected = cart.length > 0 && selectedItems.length === cart.length;

  const selectAllItems = (selected) => {
    cart.forEach((item) => dispatch(setCartItemSelected(item.id, selected)));
  };

  return (
    <div className="shopping-cart-page">
      <Header />
      <main className="shopping-cart-main">
        <div className="shopping-cart-container">
          <div className="shopping-cart-heading">
            <div>
              <p className="shopping-cart-eyebrow">YOUR BAG</p>
              <h1>Shopping Cart</h1>
              <p className="shopping-cart-count">
                {itemCount} {itemCount === 1 ? "item" : "items"} · {selectedItems.length} selected
              </p>
            </div>
            <Link className="shopping-cart-continue" to="/shop">Continue shopping</Link>
          </div>

          {cart.length === 0 ? (
            <section className="shopping-cart-empty">
              <span className="shopping-cart-empty-icon" aria-hidden="true">🛍</span>
              <h2>Your cart is empty</h2>
              <p>Discover something you love and add it to your bag.</p>
              <Link to="/shop">Start shopping</Link>
            </section>
          ) : (
            <>
              <div className="shopping-cart-table-wrap">
                <table className="shopping-cart-table">
                  <thead>
                    <tr>
                      <th className="shopping-cart-select-column">
                        <input
                          aria-label="Select all cart items"
                          checked={allSelected}
                          onChange={(event) => selectAllItems(event.target.checked)}
                          type="checkbox"
                        />
                      </th>
                      <th>Seller / Product</th>
                      <th>Unit price</th>
                      <th>Quantity</th>
                      <th>Total</th>
                      <th><span className="shopping-cart-visually-hidden">Remove</span></th>
                    </tr>
                  </thead>
                  <tbody>
                    {cart.map((item) => {
                      const quantity = Number(item.quantity) || 1;
                      const price = Number(item.price);
                      const validPrice = Number.isFinite(price) ? price : 0;
                      const imageUrl = getImageUrl(item);
                      const selected = item.selected !== false;
                      return (
                        <tr className={!selected ? "shopping-cart-row-unselected" : ""} key={item.id}>
                          <td className="shopping-cart-select-column">
                            <input
                              aria-label={`Select ${item.name || "product"}`}
                              checked={selected}
                              onChange={(event) => dispatch(setCartItemSelected(item.id, event.target.checked))}
                              type="checkbox"
                            />
                          </td>
                          <td>
                            <div className="shopping-cart-product">
                              <ImageWithFallback
                                alt={item.name || "Product"}
                                className="shopping-cart-product-image"
                                local={!imageUrl}
                                source={imageUrl || fallbackImage}
                              />
                              <div className="shopping-cart-product-details">
                                <span className="shopping-cart-seller">{getSellerName(item)}</span>
                                <span className="shopping-cart-product-name">{item.name || "Product"}</span>
                                {item.description && (
                                  <span className="shopping-cart-product-description">{item.description}</span>
                                )}
                              </div>
                            </div>
                          </td>
                          <td className="shopping-cart-price">${validPrice.toFixed(2)}</td>
                          <td>
                            <div className="shopping-cart-quantity" aria-label={`${item.name || "Product"} quantity`}>
                              <button
                                aria-label={`Decrease ${item.name || "product"} quantity`}
                                onClick={() => dispatch(decrementCartItem(item.id))}
                                type="button"
                              >−</button>
                              <span aria-live="polite">{quantity}</span>
                              <button
                                aria-label={`Increase ${item.name || "product"} quantity`}
                                onClick={() => dispatch(incrementCartItem(item.id))}
                                type="button"
                              >+</button>
                            </div>
                          </td>
                          <td className="shopping-cart-line-total">${(validPrice * quantity).toFixed(2)}</td>
                          <td>
                            <button
                              aria-label={`Remove ${item.name || "product"} from cart`}
                              className="shopping-cart-remove"
                              onClick={() => dispatch(removeCartItem(item.id))}
                              type="button"
                            >
                              <FaTrashAlt aria-hidden="true" />
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              <section className="shopping-cart-total" aria-live="polite">
                <div>
                  <span className="shopping-cart-total-label">Selected items ({selectedItems.length})</span>
                  <span className="shopping-cart-total-note">Calculated from your selected products</span>
                </div>
                <strong>${selectedTotal.toFixed(2)}</strong>
              </section>
            </>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default ShoppingCartPage;
