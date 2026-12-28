import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useHistory, useLocation, useParams } from "react-router-dom";

import ImageWithFallback from "../ImageWithFallback";
import Footer from "../../layouts/Footer";
import Header from "../../layouts/Header";
import Logos from "../../layouts/Logos";
import { fetchCategories, fetchProducts, setFilter } from "../../store/actions/productActions";
import { getCategoryPath, getCategoryTitle, getTopCategories } from "../../utils/categoryUtils";
import { getProductPagination } from "../../utils/productPagination";
import ProductCard from "../ProductCard";
import Pagination from "../Pagination";
import { getImageUrl } from "../../utils/imageUrl";
import "./Shop.css";

import shop1Image from "../../assets/images/shop1.png";
import shop2Image from "../../assets/images/shop2.png";
import shop3Image from "../../assets/images/shop3.png";
import shop4Image from "../../assets/images/shop4.png";
import shop5Image from "../../assets/images/shop5.png";

const categoryImages = [shop1Image, shop2Image, shop3Image, shop4Image, shop5Image];

const sortOptions = [
  { value: "price:asc", label: "Price: low to high" },
  { value: "price:desc", label: "Price: high to low" },
  { value: "rating:asc", label: "Rating: low to high" },
  { value: "rating:desc", label: "Rating: high to low" },
];

function createProductParams(search, categoryId) {
  const searchParams = new URLSearchParams(search);
  const params = getProductPagination(search);

  if (categoryId) params.category = categoryId;
  const filter = searchParams.get("filter");
  const sort = searchParams.get("sort");
  if (filter) params.filter = filter;
  if (sort) params.sort = sort;

  return params;
}

function createSearchString(values) {
  const searchParams = new URLSearchParams();
  ["filter", "sort", "limit", "offset"].forEach((key) => {
    if (values[key]) searchParams.set(key, values[key]);
  });
  return searchParams.toString();
}

function Shop() {
  const dispatch = useDispatch();
  const history = useHistory();
  const location = useLocation();
  const { categoryId } = useParams();
  const {
    categories,
    categoriesError,
    categoriesFetchState,
    productList,
    total,
    filter,
    fetchState,
    fetchError,
  } = useSelector((state) => state.product);
  const topCategories = getTopCategories(categories);
  const sort = new URLSearchParams(location.search).get("sort") || "price:asc";
  const { limit, offset } = getProductPagination(location.search);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    dispatch(setFilter(params.get("filter") || ""));
    dispatch(fetchProducts(createProductParams(location.search, categoryId))).catch((error) => {
      console.error("Failed to fetch products:", error);
    });
  }, [categoryId, dispatch, location.search]);

  const retryCategories = () => dispatch(fetchCategories()).catch(() => {});
  const retryFetchProducts = () => {
    dispatch(fetchProducts(createProductParams(location.search, categoryId))).catch((error) => {
      console.error("Failed to fetch products:", error);
    });
  };

  const updateQuery = (key, value) => {
    const current = Object.fromEntries(new URLSearchParams(location.search));
    if (value) current[key] = value;
    else delete current[key];
    if (key === "filter" || key === "sort") delete current.offset;

    const search = createSearchString(current);
    history.replace({
      pathname: location.pathname,
      search: search ? `?${search}` : "",
    });
  };

  const changePage = (nextOffset) => {
    const current = Object.fromEntries(new URLSearchParams(location.search));
    const search = createSearchString({
      ...current,
      limit: String(limit),
      offset: nextOffset ? String(nextOffset) : "",
    });
    history.push({
      pathname: location.pathname,
      search: search ? `?${search}` : "",
    });
  };

  return (
    <>
      <Header />
      <main className="shop-page">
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
                <Link
                  className="category-card"
                  key={category.id}
                  to={{
                    pathname: path,
                    search: createSearchString({
                      ...Object.fromEntries(new URLSearchParams(location.search)),
                      offset: "",
                    }),
                  }}
                >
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

        <section className="shop-toolbar">
          <div className="shop-container toolbar-inner">
            <p>Showing {total} results</p>

            <div className="view-options">
              <span>Views:</span>
              <button className="view-button active">▦</button>
              <button className="view-button">☷</button>
            </div>

            <div className="shop-actions">
              <select
                aria-label="Sort products"
                value={sort}
                onChange={(event) => updateQuery("sort", event.target.value)}
              >
                {sortOptions.map((option) => (
                  <option key={option.value} value={option.value}>{option.label}</option>
                ))}
              </select>

              <input
                aria-label="Filter products"
                className="filter-input"
                onChange={(event) => {
                  dispatch(setFilter(event.target.value));
                  updateQuery("filter", event.target.value);
                }}
                placeholder="Filter products"
                type="search"
                value={filter}
              />
            </div>
          </div>
        </section>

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
              productList.map((product) => (
                <ProductCard categories={categories} key={product.id} product={product} />
              ))
            ) : (
              <p className="product-status">No products found.</p>
            )}
          </div>
        </section>

        {fetchState === "FETCHED" && total > limit && (
          <section className="pagination-section">
            <Pagination total={total} limit={limit} offset={offset} onPageChange={changePage} />
          </section>
        )}
      </main>
      <Logos />
      <Footer />
    </>
  );
}

export default Shop;
