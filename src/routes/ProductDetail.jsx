import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useHistory } from "react-router-dom";
import fallbackImage from "../assets/images/shopA1.png";
import { fetchProduct } from "../store/actions/productActions";
import { getImageUrl } from "../utils/imageUrl";
import Header from "../layouts/Header";
import Logos from "../layouts/Logos";
import Footer from "../layouts/Footer";
import "./ProductDetail.css";

function ProductDetail({ match }) {
  const dispatch = useDispatch();
  const history = useHistory();
  const productId = match.params.productId ?? match.params.id;
  const { productDetail, productDetailFetchState, productDetailError } = useSelector((state) => state.product);

  useEffect(() => {
    dispatch(fetchProduct(productId)).catch(() => {});
  }, [dispatch, productId]);

  const goBack = () => {
    if (history.length > 1) history.goBack();
    else history.push("/shop");
  };

  const images = Array.isArray(productDetail?.images)
    ? [...productDetail.images].sort((left, right) => Number(left.index) - Number(right.index))
    : [];
  const imageUrl = getImageUrl({ images }) || getImageUrl(productDetail) || fallbackImage;
  const price = Number(productDetail?.price);
  const rating = Number(productDetail?.rating);
  const stock = Number(productDetail?.stock);

  return (
    <>
      <Header />
      <main className="product-detail-page">
        <section className="product-breadcrumb">
          <div className="product-container">
            <button className="product-back-button" type="button" onClick={goBack}>
              ← Back
            </button>
            <Link to="/">Home</Link>
            <span>›</span>
            <Link to="/shop">Shop</Link>
            {productDetail?.name && (
              <>
                <span>›</span>
                <span aria-current="page">{productDetail.name}</span>
              </>
            )}
          </div>
        </section>

        {productDetailFetchState === "NOT_FETCHED" || productDetailFetchState === "FETCHING" ? (
          <section className="product-detail-status" role="status" aria-live="polite">
            <span className="product-spinner" aria-hidden="true" />
            <span>Loading product...</span>
          </section>
        ) : productDetailFetchState === "ERROR" ? (
          <section className="product-detail-status product-detail-error" role="alert">
            <p>{productDetailError || "Unable to load this product."}</p>
            <button type="button" onClick={() => dispatch(fetchProduct(productId)).catch(() => {})}>
              Try again
            </button>
          </section>
        ) : productDetail ? (
          <>
            <section className="product-detail">
              <div className="product-container product-detail-grid">
                <div className="product-gallery">
                  <div className="product-main-image">
                    <img src={imageUrl} alt={productDetail.name} />
                  </div>
                  {images.length > 1 && (
                    <div className="product-thumbnail-list" aria-label="Product images">
                      {images.map((image, index) => {
                        const thumbnailUrl = getImageUrl({ images: [image] }) || fallbackImage;
                        return (
                          <div className="product-thumbnail" key={`${image.url}-${image.index ?? index}`}>
                            <img src={thumbnailUrl} alt={`${productDetail.name} view ${index + 1}`} />
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>

                <div className="product-info">
                  <h1>{productDetail.name}</h1>
                  {Number.isFinite(rating) && (
                    <div className="product-rating">
                      <span aria-label={`${rating} out of 5 stars`}>
                        {"★".repeat(Math.max(0, Math.min(5, Math.round(rating))))}
                        {"☆".repeat(5 - Math.max(0, Math.min(5, Math.round(rating))))}
                      </span>
                      <span>{rating.toFixed(1)} rating</span>
                    </div>
                  )}
                  <h2>{Number.isFinite(price) ? `$${price.toFixed(2)}` : "Price unavailable"}</h2>
                  <p className="availability">
                    Availability:
                    <strong className={stock > 0 ? "" : "out-of-stock"}>
                      {stock > 0 ? ` In stock (${stock})` : " Out of stock"}
                    </strong>
                  </p>
                  {Number.isFinite(Number(productDetail.sell_count)) && (
                    <p className="product-sell-count">{Number(productDetail.sell_count)} sold</p>
                  )}
                  <p className="product-description">
                    {productDetail.description || "No description is available for this product."}
                  </p>
                </div>
              </div>
            </section>

            <section className="product-tabs">
              <div className="product-container">
                <div className="tabs">
                  <span>Description</span>
                  <span>Product information</span>
                </div>
                <div className="product-description-content">
                  <div className="description-image">
                    <img src={imageUrl} alt="" />
                  </div>
                  <div className="description-text">
                    <h2>{productDetail.name}</h2>
                    <p>{productDetail.description || "No description is available for this product."}</p>
                  </div>
                  <div className="description-list">
                    <h2>Product details</h2>
                    <p>Category: {productDetail.category_id ?? "Not specified"}</p>
                    <p>Stock: {Number.isFinite(stock) ? stock : "Not specified"}</p>
                    <p>Rating: {Number.isFinite(rating) ? rating.toFixed(1) : "Not rated"}</p>
                    <p>Sold: {Number.isFinite(Number(productDetail.sell_count)) ? productDetail.sell_count : "Not specified"}</p>
                  </div>
                </div>
              </div>
<<<<<<< Updated upstream
            </section>
          </>
        ) : (
          <section className="product-detail-status product-detail-error" role="alert">
            <p>Product not found.</p>
          </section>
        )}
=======

            </div>

            {/* RIGHT - INFO */}
            <div className="product-info">

              <h1>Graphic Design</h1>

              <div className="product-rating">
                <span>★★★★★</span>
                <span>10 Reviews</span>
              </div>

              <h2>$6.48</h2>

              <p className="availability">
                Availability:
                <strong> In Stock</strong>
              </p>

              <p className="product-description">
                Met minim Mollie non desert Alamo est sit cliquey dolor
                do met sent. RELIT official consequent door ENIM RELIT
                Mollie. Excitation venial consequent sent nostrum met.
              </p>

              <hr />

              {/* COLORS */}
              <div className="detail-colors">
                <span className="detail-color blue"></span>
                <span className="detail-color green"></span>
                <span className="detail-color orange"></span>
                <span className="detail-color dark"></span>
              </div>

              {/* BUTTONS */}
              <div className="product-actions">
                <button className="select-options">
                  Select Options
                </button>

                <button className="icon-button">
                  ♡
                </button>

                <button className="icon-button">
                  🛒
                </button>

                <button className="icon-button">
                  👁
                </button>
              </div>

            </div>

          </div>
        </section>

        {/* TABS */}
        <section className="product-tabs">
          <div className="product-container">

            <div className="tabs">
              <span>Description</span>
              <span>Additional Information</span>
              <span>Reviews <b>(0)</b></span>
            </div>

            <div className="product-description-content">

              <div className="description-image">
                <img
                  src={image}
                  alt=""
                />
              </div>

              <div className="description-text">
                <h2>the quick fox jumps over</h2>

                <p>
                  Met minim Mollie non desert Alamo est sit cliquey
                  dolor do met sent. RELIT official consequent door
                  ENIM RELIT Mollie.
                </p>

                <p>
                  Met minim Mollie non desert Alamo est sit cliquey
                  dolor do met sent. RELIT official consequent door
                  ENIM RELIT Mollie.
                </p>
              </div>

              <div className="description-list">
                <h2>the quick fox jumps over</h2>

                <p>› the quick fox jumps over the lazy dog</p>
                <p>› the quick fox jumps over the lazy dog</p>
                
                

                <h2>the quick fox jumps over</h2>

                <p>› the quick fox jumps over the lazy dog</p>
                <p>› the quick fox jumps over the lazy dog</p>
              </div>

            </div>

          </div>
        </section>

>>>>>>> Stashed changes
      </main>
      <Logos />
      <Footer />
    </>
  );
}

export default ProductDetail;
