
import { ShoppingCart, ArrowUpRight } from "lucide-react";
import { useCart } from "../context/CartContext";

function FoodCard({ food }) {
  const { addToCart } = useCart();

  return (
    <article className="food-card">

      <div className="food-image-wrapper">
        <img
          src={food.image}
          alt={food.name}
          loading="lazy"
          className="food-image"
        />

        <span className="food-category">
          {food.category}
        </span>
      </div>

      <div className="food-card-content">

        <div className="food-card-title">
          <h3>{food.name}</h3>

          <ArrowUpRight
            size={19}
            className="food-card-arrow"
          />
        </div>

        <p className="food-description">
          {food.description}
        </p>

        <div className="food-card-divider"></div>

        <div className="food-card-bottom">

          <div className="food-price">
            <span>PRICE</span>
            <strong>
              Rs. {food.price.toLocaleString("en-PK")}
            </strong>
          </div>

          <button
            className="add-to-cart-btn"
            onClick={() => addToCart(food)}
            aria-label={`Add ${food.name} to cart`}
          >
            <ShoppingCart size={17} />
            Add to Cart
          </button>

        </div>

      </div>
    </article>
  );
}

export default FoodCard;
