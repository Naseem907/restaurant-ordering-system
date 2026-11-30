
import { useState } from "react";
import Navbar from "../components/Navbar";
import FoodCard from "../components/FoodCard";
import { categories, foods } from "../data/foods";
import { useCart } from "../context/CartContext";

function Menu() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const { cartCount } = useCart();

  const filteredFoods =
    selectedCategory === "All"
      ? foods
      : foods.filter(
          (food) => food.category === selectedCategory
        );

  return (
    <>
      <Navbar />

      <main className="menu-page">
        <div className="menu-heading">
          <span>OUR MENU</span>

          <h1>Explore Our Delicious Food</h1>

          <p>
            Choose your favorite food from our restaurant.
          </p>

          <h3>Cart Items: {cartCount}</h3>
        </div>

        <div className="category-list">
          {categories.map((category) => (
            <button
              key={category}
              className={
                selectedCategory === category ? "active" : ""
              }
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="food-grid">
          {filteredFoods.map((food) => (
            <FoodCard
              key={food.id}
              food={food}
            />
          ))}
        </div>
      </main>
    </>
  );
}

export default Menu;
