
import { useMemo, useState } from "react";
import {
  Search,
  ShoppingCart,
  Utensils,
  SlidersHorizontal,
} from "lucide-react";

import Navbar from "../components/Navbar";
import FoodCard from "../components/FoodCard";
import { categories, foods } from "../data/foods";
import { useCart } from "../context/CartContext";

function Menu() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");

  const { cartCount } = useCart();

  const filteredFoods = useMemo(() => {
    return foods.filter((food) => {
      const matchesCategory =
        selectedCategory === "All" ||
        food.category === selectedCategory;

      const matchesSearch =
        food.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        food.description.toLowerCase().includes(searchTerm.toLowerCase());

      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchTerm]);

  return (
    <>
      <Navbar />

      <main className="menu-page">

        {/* MENU HERO */}
        <section className="menu-hero">
          <div className="menu-hero-content">
            <span className="menu-eyebrow">
              <Utensils size={15} />
              FOODIEHUB COLLECTION
            </span>

            <h1>
              Discover Our
              <br />
              <span>Delicious Menu.</span>
            </h1>

            <p>
              Explore our carefully selected dishes, discover
              your favorites and enjoy delicious food made
              for every craving.
            </p>

            <div className="menu-hero-stats">
              <div>
                <strong>{foods.length}+</strong>
                <span>Delicious Choices</span>
              </div>

              <div className="menu-stat-divider"></div>

              <div>
                <strong>{categories.length - 1}</strong>
                <span>Food Categories</span>
              </div>

              <div className="menu-stat-divider"></div>

              <div>
                <strong>{cartCount}</strong>
                <span>Cart Items</span>
              </div>
            </div>
          </div>

          <div className="menu-hero-decoration">
            <div className="menu-decoration-circle">
              <Utensils size={85} strokeWidth={1.1} />
            </div>
            <span>MADE FOR FOOD LOVERS</span>
          </div>
        </section>

        {/* MENU CONTENT */}
        <section className="menu-content">

          <div className="menu-section-heading">
            <div>
              <span className="section-eyebrow">
                EXPLORE OUR COLLECTION
              </span>

              <h2>Find Your Favorite Food</h2>

              <p>
                Delicious choices for every mood and craving.
              </p>
            </div>

            <div className="menu-cart-indicator">
              <ShoppingCart size={19} />
              <span>{cartCount} items in cart</span>
            </div>
          </div>

          {/* FILTER TOOLBAR */}
          <div className="menu-toolbar">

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

            <div className="menu-search">
              <Search size={19} />

              <input
                type="text"
                placeholder="Search your favorite food..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />

              <SlidersHorizontal size={17} className="search-filter-icon" />
            </div>

          </div>

          {/* FOOD RESULTS */}
          <div className="menu-results-heading">
            <div>
              <h3>
                {selectedCategory === "All"
                  ? "All Delicious Food"
                  : selectedCategory}
              </h3>

              <p>
                Showing {filteredFoods.length} delicious
                {filteredFoods.length === 1 ? " item" : " items"}
              </p>
            </div>
          </div>

          <div className="food-grid">
            {filteredFoods.length > 0 ? (
              filteredFoods.map((food) => (
                <FoodCard key={food.id} food={food} />
              ))
            ) : (
              <div className="menu-empty-state">
                <Search size={38} />
                <h3>No food found</h3>
                <p>
                  Try another search or select a different category.
                </p>

                <button
                  onClick={() => {
                    setSearchTerm("");
                    setSelectedCategory("All");
                  }}
                >
                  Clear Filters
                </button>
              </div>
            )}
          </div>

        </section>

      </main>
    </>
  );
}

export default Menu;
