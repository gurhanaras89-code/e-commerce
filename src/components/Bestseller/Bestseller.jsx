import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import fallbackImage from "../../assets/images/shopA1.png";
import ImageWithFallback from "../ImageWithFallback";
import { fetchProducts } from "../../store/actions/productActions";
import { getImageUrl } from "../../utils/imageUrl";
import { getProductDetailPath } from "../../utils/categoryUtils";

function Bestseller() {
  const dispatch = useDispatch();
  const { categories, productList, fetchState, fetchError } = useSelector((state) => state.product);

  useEffect(() => {
    dispatch(fetchProducts({ limit: 8, offset: 0 })).catch((error) => {
      console.error("Failed to fetch homepage products:", error);
    });
  }, [dispatch]);

  return (
    <section
      style={{
        backgroundColor: "#ffffff",
        paddingTop: "70px",
        paddingBottom: "80px",
      }}
    >
      <div
        style={{
          maxWidth: "850px",
          margin: "0 auto",
          padding: "0 20px",
          boxSizing: "border-box",
        }}
      >
        {/* BAŞLIK */}
        <div
          style={{
            textAlign: "center",
            marginBottom: "45px",
          }}
        >
          <p
            style={{
              margin: 0,
              fontSize: "12px",
              fontWeight: 500,
              color: "#737373",
            }}
          >
            Featured Products
          </p>

          <h2
            style={{
              margin: "8px 0 8px",
              fontSize: "20px",
              lineHeight: "24px",
              fontWeight: 700,
              color: "#252B42",
            }}
          >
            BESTSELLER PRODUCTS
          </h2>

          <p
            style={{
              margin: 0,
              fontSize: "10px",
              color: "#737373",
            }}
          >
            Problems trying to resolve the conflict between
          </p>
        </div>

        {/* ÜRÜNLER */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            columnGap: "18px",
            rowGap: "55px",
          }}
        >
          {fetchState === "NOT_FETCHED" || fetchState === "FETCHING" ? (
            <p role="status">Loading products...</p>
          ) : fetchState === "ERROR" ? (
            <p role="alert">{fetchError}</p>
          ) : productList.slice(0, 8).map((product) => {
            const imageUrl = getImageUrl(product);

            return (
              <Link
                key={product.id}
                to={getProductDetailPath(product, categories)}
                aria-label={`View ${product.name}`}
                style={{
                  color: "inherit",
                  textAlign: "center",
                  textDecoration: "none",
                }}
              >
                {/* FOTOĞRAF */}
                <div
                  style={{
                    width: "100%",
                    height: "285px",
                    overflow: "hidden",
                  }}
                >
                  <ImageWithFallback
                    source={imageUrl || fallbackImage}
                    local={!imageUrl}
                    alt={product.name}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      display: "block",
                    }}
                  />
                </div>

                {/* ÜRÜN BİLGİSİ */}
                <div
                  style={{
                    paddingTop: "16px",
                  }}
                >
                  <h3
                    style={{
                      margin: 0,
                      fontSize: "11px",
                      fontWeight: 700,
                      color: "#252B42",
                    }}
                  >
                    {product.name}
                  </h3>

                  <p
                    style={{
                      margin: "8px 0 12px",
                      fontSize: "9px",
                      fontWeight: 600,
                      color: "#737373",
                    }}
                  >
                    {product.description || "Product details"}
                  </p>

                  {/* FİYAT */}
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      gap: "5px",
                    }}
                  >
                    <span
                      style={{
                        fontSize: "10px",
                        fontWeight: 700,
                        color: "#23856D",
                      }}
                    >
                      {Number.isFinite(Number(product.price))
                        ? `$${Number(product.price).toFixed(2)}`
                        : "Price unavailable"}
                    </span>
                  </div>

                  {/* RENKLER */}
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "center",
                      gap: "5px",
                      marginTop: "12px",
                    }}
                  >
                    <span
                      style={{
                        width: "9px",
                        height: "9px",
                        borderRadius: "50%",
                        backgroundColor: "#23A6F0",
                      }}
                    />

                    <span
                      style={{
                        width: "9px",
                        height: "9px",
                        borderRadius: "50%",
                        backgroundColor: "#23856D",
                      }}
                    />

                    <span
                      style={{
                        width: "9px",
                        height: "9px",
                        borderRadius: "50%",
                        backgroundColor: "#E77C40",
                      }}
                    />

                    <span
                      style={{
                        width: "9px",
                        height: "9px",
                        borderRadius: "50%",
                        backgroundColor: "#252B42",
                      }}
                    />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Bestseller;