
import { ShoppingCart } from "lucide-react";
import { useCart } from "../context/CartContext";

function FoodCard({ food }) {
  const { addToCart } = useCart();

  return (
    <div className="food-card">
      <img src={food.image} alt={food.name} />

      <div className="food-card-content">
        <span className="food-category">
          {food.category}
        </span>

        <h3>{food.name}</h3>

        <p>{food.description}</p>

        <div className="food-card-bottom">
          <strong>
            Rs. {food.price.toLocaleString("en-PK")}
          </strong>

          <button onClick={() => addToCart(food)}>
            <ShoppingCart size={17} />
            Add
          </button>
        </div>
      </div>
    </div>
  );
}

export default FoodCard;
