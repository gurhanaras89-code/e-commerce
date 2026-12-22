import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import Footer from "../../layouts/Footer";
import Header from "../../layouts/Header";
import Logos from "../../layouts/Logos";
import { fetchCategories } from "../../store/actions/productActions";
import { getCategoryPath, getCategoryTitle, getTopCategories } from "../../utils/categoryUtils";
import "./Shop.css";

import shop1Image from "../../assets/images/shop1.png";
import shop2Image from "../../assets/images/shop2.png";
import shop3Image from "../../assets/images/shop3.png";
import shop4Image from "../../assets/images/shop4.png";
import shop5Image from "../../assets/images/shop5.png";

const categoryImages = [shop1Image, shop2Image, shop3Image, shop4Image, shop5Image];

const products = [
  "shopA1.png",
  "shopA2.png",
  "shopA3.png",
  "shopA4.png",
  "shopA5.png",
  "shopA6.png",
  "shopA7.png",
  "shopA8.png",
  "shopA9.png",
  "shopA10.png",
  "shopA11.png",
  "shopA12.png",
];

function Shop() {
  const dispatch = useDispatch();
  const { categories, categoriesError, categoriesFetchState } = useSelector((state) => state.product);
  const topCategories = getTopCategories(categories);

  const retryCategories = () => dispatch(fetchCategories()).catch(() => {});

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

              return (
                <Link className="category-card" key={category.id} to={path}>
                  <img src={category.img || categoryImages[index % categoryImages.length]} alt="" />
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

            <p>Showing all 12 results</p>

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
          <div className="shop-container product-grid">

            {products.map((product, index) => (
              <Link
                to={`/product/${index + 1}`}
                className="product-card"
                key={product}
              >
                <div className="product-image">
                  <img
                    src={`/src/assets/images/${product}`}
                    alt={`Product ${index + 1}`}
                  />
                </div>

                <h3>Graphic Design</h3>

                <p className="product-department">
                  English Department
                </p>

                <div className="product-price">
                  <span className="old-price">$16.48</span>
                  <span className="new-price">$6.48</span>
                </div>

                <div className="product-colors">
                  <span className="color blue"></span>
                  <span className="color green"></span>
                  <span className="color orange"></span>
                  <span className="color dark"></span>
                </div>
              </Link>
            ))}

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