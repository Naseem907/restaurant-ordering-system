
import { Link } from "react-router-dom";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Star,
  Truck,
  Utensils,
} from "lucide-react";

function Hero() {
  return (
    <section className="hero-section">
      <div className="hero-container">

        {/* LEFT CONTENT */}
        <div className="hero-content">

          <div className="hero-tag">
            <span className="hero-tag-dot"></span>
            WELCOME TO FOODIEHUB
          </div>

          <h1>
            Taste the Joy of
            <br />
            <span>Delicious Food.</span>
          </h1>

          <p className="hero-description">
            Discover delicious flavors, freshly prepared meals
            and unforgettable dining experiences. Your favorite
            food is just a few clicks away.
          </p>

          <div className="hero-buttons">
            <Link to="/menu" className="hero-primary-btn">
              Explore Our Menu
              <ArrowRight size={19} />
            </Link>

            <a href="#about" className="hero-secondary-btn">
              Discover More
            </a>
          </div>

          {/* FEATURES */}
          <div className="hero-features">

            <div className="hero-feature">
              <span className="feature-icon">
                <CheckCircle2 size={20} />
              </span>
              <div>
                <strong>Fresh Food</strong>
                <span>Quality Ingredients</span>
              </div>
            </div>

            <div className="hero-feature">
              <span className="feature-icon">
                <Truck size={20} />
              </span>
              <div>
                <strong>Fast Delivery</strong>
                <span>At Your Doorstep</span>
              </div>
            </div>

            <div className="hero-feature">
              <span className="feature-icon">
                <Clock size={20} />
              </span>
              <div>
                <strong>Easy Ordering</strong>
                <span>Simple & Convenient</span>
              </div>
            </div>

          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="hero-visual">

          <div className="hero-image-wrapper">
            <img
              src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=1000&auto=format&fit=crop&q=85"
              alt="Fresh and delicious healthy restaurant meal"
              className="hero-main-image"
            />
          </div>

          {/* RATING CARD */}
          <div className="hero-rating-card">
            <div className="rating-icon">
              <Star size={22} fill="currentColor" />
            </div>

            <div>
              <strong>Delicious Moments</strong>
              <span>Made with love & freshness</span>
            </div>
          </div>

          {/* SPECIAL CARD */}
          <div className="hero-special-card">
            <div className="special-icon">
              <Utensils size={21} />
            </div>

            <div>
              <span>OUR PROMISE</span>
              <strong>Fresh & Tasty Every Day</strong>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Hero;
