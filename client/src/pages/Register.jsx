
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  Utensils,
  UserRound,
  Mail,
  Phone,
  LockKeyhole,
  Sparkles,
  ShieldCheck,
} from "lucide-react";
import { registerUser } from "../services/authService";

function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    try {
      await registerUser(formData);

      setSuccess(
        "Your account has been created successfully! Redirecting to login..."
      );

      setTimeout(() => {
        navigate("/login");
      }, 1500);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Registration failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="premium-auth-page">
      <div className="premium-auth-shell">

        {/* LEFT: RESTAURANT BRANDING */}
        <section className="auth-visual-panel">
          <Link to="/" className="auth-brand">
            <span className="auth-brand-icon">
              <Utensils size={23} />
            </span>
            <span>
              Foodie<span>Hub</span>
            </span>
          </Link>

          <div className="auth-visual-content">
            <span className="auth-visual-tag">
              <Sparkles size={14} />
              JOIN THE FOODIE FAMILY
            </span>

            <h1>
              Your next
              <br />
              favourite meal
              <br />
              <span>starts here.</span>
            </h1>

            <p>
              Create your account and discover a world of
              delicious food, easy ordering, and delightful
              dining experiences.
            </p>

            <div className="auth-visual-rating">
              <div className="auth-rating-stars">★★★★★</div>
              <div>
                <strong>A better way to order</strong>
                <span>Discover. Order. Enjoy.</span>
              </div>
            </div>
          </div>

          <div className="auth-visual-footer">
            <span>Freshly prepared</span>
            <span className="auth-footer-dot">•</span>
            <span>Simply delicious</span>
          </div>
        </section>

        {/* RIGHT: REGISTRATION FORM */}
        <section className="auth-form-panel">
          <div className="auth-form-top">
            <span className="auth-mobile-brand">
              <Utensils size={19} />
              Foodie<span>Hub</span>
            </span>

            <p>
              Already a member?{" "}
              <Link to="/login">Sign in</Link>
            </p>
          </div>

          <div className="auth-form-container register-form-container">
            <div className="auth-form-heading">
              <span className="auth-form-eyebrow">
                GET STARTED
              </span>

              <h2>Create your account</h2>

              <p>
                Join FoodieHub and make every meal special.
              </p>
            </div>

            {error && (
              <div className="auth-alert auth-alert-error">
                {error}
              </div>
            )}

            {success && (
              <div className="auth-alert auth-alert-success">
                {success}
              </div>
            )}

            <form onSubmit={handleSubmit} className="premium-auth-form">
              <div className="auth-input-group">
                <label htmlFor="register-name">Full Name</label>

                <div className="auth-input-box">
                  <UserRound size={18} />
                  <input
                    id="register-name"
                    type="text"
                    name="name"
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChange={handleChange}
                    autoComplete="name"
                    required
                  />
                </div>
              </div>

              <div className="auth-input-group">
                <label htmlFor="register-email">Email Address</label>

                <div className="auth-input-box">
                  <Mail size={18} />
                  <input
                    id="register-email"
                    type="email"
                    name="email"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    autoComplete="email"
                    required
                  />
                </div>
              </div>

              <div className="auth-input-group">
                <label htmlFor="register-phone">
                  Phone Number <span>(Optional)</span>
                </label>

                <div className="auth-input-box">
                  <Phone size={18} />
                  <input
                    id="register-phone"
                    type="tel"
                    name="phone"
                    placeholder="Enter your phone number"
                    value={formData.phone}
                    onChange={handleChange}
                    autoComplete="tel"
                  />
                </div>
              </div>

              <div className="auth-input-group">
                <label htmlFor="register-password">Password</label>

                <div className="auth-input-box">
                  <LockKeyhole size={18} />
                  <input
                    id="register-password"
                    type="password"
                    name="password"
                    placeholder="Create a password"
                    value={formData.password}
                    onChange={handleChange}
                    autoComplete="new-password"
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                className="auth-submit-btn"
                disabled={loading}
              >
                {loading ? "Creating account..." : "Create Account"}
                {!loading && <ArrowRight size={18} />}
              </button>
            </form>

            <div className="auth-security-note">
              <ShieldCheck size={17} />
              <span>Your information is kept secure.</span>
            </div>

            <div className="auth-form-bottom">
              Already have an account?{" "}
              <Link to="/login">Sign in here</Link>
            </div>
          </div>

          <div className="auth-copyright">
            © {new Date().getFullYear()} FoodieHub. All rights reserved.
          </div>
        </section>
      </div>
    </main>
  );
}

export default Register;
