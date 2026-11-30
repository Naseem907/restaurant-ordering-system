
function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <span className="hero-tag">WELCOME TO FOODIEHUB</span>

        <h1>
          Delicious Food,
          <br />
          Delivered <span>Fresh.</span>
        </h1>

        <p>
          Discover amazing flavors, order your favorite meals,
          and enjoy restaurant-quality food at your doorstep.
        </p>

        <div className="hero-buttons">
          <a href="#menu" className="primary-btn">
            Explore Menu
          </a>

          <a href="#reservation" className="secondary-btn">
            Book a Table
          </a>
        </div>

        <div className="hero-info">
          <div>
            <strong>Fresh</strong>
            <span>Quality Ingredients</span>
          </div>
          <div>
            <strong>Fast</strong>
            <span>Quick Delivery</span>
          </div>
          <div>
            <strong>Easy</strong>
            <span>Online Ordering</span>
          </div>
        </div>
      </div>

      <div className="hero-image">
        <img
          src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=900"
          alt="Fresh and delicious restaurant food"
        />
        <div className="floating-card">
          <span>Today's Special</span>
          <strong>Fresh & Delicious</strong>
        </div>
      </div>
    </section>
  );
}

export default Hero;
