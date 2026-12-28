import { useDispatch } from "react-redux";
import { Link, useParams } from "react-router-dom";
import fallbackImage from "../assets/images/shopA1.png";
import ImageWithFallback from "./ImageWithFallback";
import { getImageUrl } from "../utils/imageUrl";
import { getProductDetailPath } from "../utils/categoryUtils";
import { addToCart } from "../store/actions/shoppingCartActions";

function ProductCard({ product, categories = [] }) {
  const dispatch = useDispatch();
  const route = useParams();
  const imageUrl = getImageUrl(product);
  const price = Number(product.price);
  const detailPath = getProductDetailPath(product, categories, route);
  const outOfStock = Number.isFinite(Number(product.stock)) && Number(product.stock) <= 0;

  return (
    <article className="product-card">
      <Link to={detailPath} className="product-card-link">
        <div className="product-image">
          <ImageWithFallback
            source={imageUrl || fallbackImage}
            local={!imageUrl}
            alt={product.name}
          />
        </div>

        <h3>{product.name}</h3>
        <p className="product-department">{product.description}</p>

        <div className="product-price">
          <span className="new-price">
            {Number.isFinite(price) ? `$${price.toFixed(2)}` : "Price unavailable"}
          </span>
        </div>
      </Link>
      <button
        className="product-add-to-cart"
        type="button"
        disabled={outOfStock}
        onClick={() => dispatch(addToCart(product))}
      >
        {outOfStock ? "Out of stock" : "Add to Cart"}
      </button>
    </article>
  );
}

export default ProductCard;