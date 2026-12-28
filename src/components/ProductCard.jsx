import { Link, useParams } from "react-router-dom";
import fallbackImage from "../assets/images/shopA1.png";
import ImageWithFallback from "./ImageWithFallback";
import { getImageUrl } from "../utils/imageUrl";
import { getProductDetailPath } from "../utils/categoryUtils";

function ProductCard({ product, categories = [] }) {
  const route = useParams();
  const imageUrl = getImageUrl(product);
  const price = Number(product.price);
  const detailPath = getProductDetailPath(product, categories, route);

  return (
    <Link to={detailPath} className="product-card">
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
  );
}

export default ProductCard;