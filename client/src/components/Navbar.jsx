
import { Link, NavLink } from "react-router-dom";
import {
  ShoppingCart,
  Utensils,
  UserRound,
  LogOut,
  CalendarDays,
} from "lucide-react";

import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const { cartCount } = useCart();
  const { user, isAuthenticated, logout } = useAuth();

  return (
    <header className="site-header">
      <nav className="navbar">
        <Link to="/" className="logo">
          <span className="logo-icon">
            <Utensils size={23} />
          </span>

          <span>
            Foodie<span className="logo-highlight">Hub</span>
          </span>
        </Link>

        <div className="nav-links">
          <NavLink to="/" end>
            Home
          </NavLink>

          <NavLink to="/menu">
            Our Menu
          </NavLink>

          <NavLink
            to="/reservation"
            className="nav-reservation-link"
          >
            <CalendarDays size={16} />
            Reservation
          </NavLink>

          <a href="/#about">About</a>
        </div>

        <div className="nav-actions">
          <Link to="/cart" className="cart-link">
            <ShoppingCart size={19} />
            <span>Cart</span>
            <span className="cart-badge">{cartCount}</span>
          </Link>

          {isAuthenticated ? (
            <div className="nav-user">
              <span className="user-icon">
                <UserRound size={17} />
              </span>

              <span className="user-name">
                {user?.name || "My Account"}
              </span>

              <button
                className="logout-btn"
                onClick={logout}
                title="Logout"
              >
                <LogOut size={17} />
                Logout
              </button>
            </div>
          ) : (
            <div className="auth-nav-actions">
              <Link to="/login" className="nav-login">
                Login
              </Link>

              <Link to="/register" className="nav-register">
                Sign Up
              </Link>
            </div>
          )}
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
