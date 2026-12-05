
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Award,
  ChefHat,
  Heart,
  Leaf,
  Sparkles,
} from "lucide-react";

import Navbar from "../components/Navbar";
import Hero from "../components/Hero";

function Home() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />

        {/* Premium About Section */}
        <section className="about-premium" id="about">
          <div className="about-container">

            <div className="about-image-wrapper">
              <img
                src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1000&q=85"
                alt="Elegant restaurant dining experience"
                className="about-main-image"
              />

              <div className="about-image-overlay">
                <Sparkles size={19} />
                <div>
                  <strong>Made with Passion</strong>
                  <span>Served with Love</span>
                </div>
              </div>

              <div className="about-experience-card">
                <span>01</span>
                <strong>Quality</strong>
                <small>In every detail</small>
              </div>
            </div>

            <div className="about-content">
              <span className="about-eyebrow">
                <span></span>
                DISCOVER FOODIEHUB
              </span>

              <h2>
                More Than Food.
                <br />
                <span>A Better Experience.</span>
              </h2>

              <p className="about-description">
                At FoodieHub, we believe great food brings people
                together. Our passion is to serve delicious meals
                prepared with care, quality ingredients, and a
                commitment to making every visit special.
              </p>

              <p className="about-description secondary">
                Whether you're enjoying a meal with family,
                catching up with friends, or ordering from home,
                we're here to make every moment memorable.
              </p>

              <div className="about-features">
                <div className="about-feature">
                  <div className="about-feature-icon">
                    <Leaf size={21} />
                  </div>
                  <div>
                    <h3>Fresh Ingredients</h3>
                    <p>Quality ingredients in every dish.</p>
                  </div>
                </div>

                <div className="about-feature">
                  <div className="about-feature-icon">
                    <ChefHat size={21} />
                  </div>
                  <div>
                    <h3>Expert Preparation</h3>
                    <p>Food prepared with passion and care.</p>
                  </div>
                </div>

                <div className="about-feature">
                  <div className="about-feature-icon">
                    <Heart size={21} />
                  </div>
                  <div>
                    <h3>Memorable Moments</h3>
                    <p>A welcoming experience every time.</p>
                  </div>
                </div>
              </div>

              <Link to="/menu" className="about-discover-btn">
                Discover Our Menu
                <ArrowRight size={18} />
              </Link>
            </div>

          </div>
        </section>
      </main>
    </>
  );
}

export default Home;
