
import { Link } from "react-router-dom";
import { ShoppingCart, Utensils } from "lucide-react";
import { useCart } from "../context/CartContext";

function Navbar() {
  const { cartCount } = useCart();

  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        <Utensils size={25} />
        <span>
          Foodie<span className="logo-highlight">Hub</span>
        </span>
      </Link>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/menu">Our Menu</Link>
        <Link to="/#about">About</Link>
      </div>

      <div className="nav-actions">
        <Link to="/cart" className="cart-link">
          <ShoppingCart size={20} />
          <span>Cart ({cartCount})</span>
        </Link>

        <Link to="/login" className="login-btn">
          Login
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
