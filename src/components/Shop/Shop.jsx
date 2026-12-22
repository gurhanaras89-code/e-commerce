import { Link } from "react-router-dom";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import ImageWithFallback from "../ImageWithFallback";
import Footer from "../../layouts/Footer";
import Header from "../../layouts/Header";
import Logos from "../../layouts/Logos";
import { fetchCategories, fetchProducts } from "../../store/actions/productActions";
import { getCategoryPath, getCategoryTitle, getTopCategories } from "../../utils/categoryUtils";
import ProductCard from "../ProductCard";
import { getImageUrl } from "../../utils/imageUrl";
import "./Shop.css";

import shop1Image from "../../assets/images/shop1.png";
import shop2Image from "../../assets/images/shop2.png";
import shop3Image from "../../assets/images/shop3.png";
import shop4Image from "../../assets/images/shop4.png";
import shop5Image from "../../assets/images/shop5.png";

const categoryImages = [shop1Image, shop2Image, shop3Image, shop4Image, shop5Image];
function Shop() {
  const dispatch = useDispatch();
  const {
    categories,
    categoriesError,
    categoriesFetchState,
    productList,
    total,
    fetchState,
    fetchError,
  } = useSelector((state) => state.product);
  const topCategories = getTopCategories(categories);

  const retryCategories = () => dispatch(fetchCategories()).catch(() => {});

  useEffect(() => {
    dispatch(fetchProducts()).catch((error) => {
      console.error("Failed to fetch products:", error);
    });
  }, [dispatch]);

  const retryFetchProducts = () => {
    dispatch(fetchProducts()).catch((error) => {
      console.error("Failed to fetch products:", error);
    });
  };

  return (
    <>
      <Header />
      <main className="shop-page">

        {/* SHOP HEADER */}
        <section className="shop-heading">
          <div className="shop-container">
            <h1>Shop</h1>

            <div className="breadcrumb">
              <span>Home</span>
              <span>›</span>
              <span>Shop</span>
            </div>
          </div>
        </section>

        {/* CATEGORIES */}
        <section className="shop-categories">
          <div className="shop-container category-grid">

            {categoriesFetchState === "FETCHING" && <p role="status">Loading categories...</p>}
            {categoriesFetchState === "ERROR" && (
              <div className="category-message" role="alert">
                <span>{categoriesError}</span>
                <button type="button" onClick={retryCategories}>Retry</button>
              </div>
            )}
            {categoriesFetchState === "FETCHED" && topCategories.length === 0 && (
              <p className="category-message">No categories are available.</p>
            )}
            {categoriesFetchState === "FETCHED" && topCategories.map((category, index) => {
              const path = getCategoryPath(category);
              if (!path) return null;
              const rating = category.rating_value ?? category.rating;
              const categoryImage = getImageUrl(category);

              return (
                <Link className="category-card" key={category.id} to={path}>
                  <ImageWithFallback
                    source={categoryImage || categoryImages[index % categoryImages.length]}
                    local={!categoryImage}
                    alt=""
                  />
                  <div className="category-overlay">
                    <h3>{getCategoryTitle(category)}</h3>
                    <span>{rating ?? ""}</span>
                  </div>
                </Link>
              );
            })}

          </div>
        </section>

        {/* PRODUCTS TOOLBAR */}
        <section className="shop-toolbar">
          <div className="shop-container toolbar-inner">

            <p>Showing {total} results</p>

            <div className="view-options">
              <span>Views:</span>
              <button className="view-button active">▦</button>
              <button className="view-button">☷</button>
            </div>

            <div className="shop-actions">
              <select defaultValue="Popularity">
                <option>Popularity</option>
                <option>Newest</option>
                <option>Price Low</option>
                <option>Price High</option>
              </select>

              <button className="filter-button">
                Filter
              </button>
            </div>

          </div>
        </section>

        {/* PRODUCTS */}
        <section className="products-section">
          <div className="shop-container product-grid" aria-busy={fetchState === "FETCHING"}>
            {fetchState === "NOT_FETCHED" || fetchState === "FETCHING" ? (
              <div className="product-status" role="status" aria-live="polite">
                <span className="product-spinner" aria-hidden="true" />
                <span>Loading products...</span>
              </div>
            ) : fetchState === "ERROR" ? (
              <div className="product-status product-load-error" role="alert">
                <p>{fetchError}</p>
                <button className="filter-button" type="button" onClick={retryFetchProducts}>
                  Try again
                </button>
              </div>
            ) : productList.length ? (
              productList.map((product) => <ProductCard key={product.id} product={product} />)
            ) : (
              <p className="product-status">No products found.</p>
            )}
          </div>
        </section>

        {/* PAGINATION */}
        <section className="pagination-section">
          <div className="pagination">

            <button disabled>First</button>
            <button>1</button>
            <button className="current">2</button>
            <button>3</button>
            <button>Next</button>

          </div>
        </section>


      </main>
      <Logos />
      <Footer />
    </>
  );
}

export default Shop;