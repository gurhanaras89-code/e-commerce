import { Link } from "react-router-dom";
import fallbackImage from "../assets/images/shopA1.png";

function ProductCard({ product }) {
  const image = product.images?.[0]?.url || fallbackImage;
  const price = Number(product.price);

  return (
    <Link to={`/product/${product.id}`} className="product-card">
      <div className="product-image">
        <img src={image} alt={product.name} />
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