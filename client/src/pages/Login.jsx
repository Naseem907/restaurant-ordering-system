
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  Utensils,
  Mail,
  LockKeyhole,
  Sparkles,
  ShieldCheck,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";

function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");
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
    setLoading(true);

    try {
      const data = await login(formData);

if (data.user?.role === "ADMIN") {
  navigate("/admin");
} else {
  navigate("/");
}
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Login failed. Please try again."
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
              GOOD FOOD. GOOD MOOD.
            </span>

            <h1>
              Taste the joy
              <br />
              of <span>every moment.</span>
            </h1>

            <p>
              Fresh ingredients, delicious flavours, and
              memorable meals. Your favourite food is just
              a few clicks away.
            </p>

            <div className="auth-visual-rating">
              <div className="auth-rating-stars">★★★★★</div>
              <div>
                <strong>Made with passion</strong>
                <span>Quality food, unforgettable taste</span>
              </div>
            </div>
          </div>

          <div className="auth-visual-footer">
            <span>Freshly prepared</span>
            <span className="auth-footer-dot">•</span>
            <span>Simply delicious</span>
          </div>
        </section>

        {/* RIGHT: LOGIN FORM */}
        <section className="auth-form-panel">
          <div className="auth-form-top">
            <span className="auth-mobile-brand">
              <Utensils size={19} />
              Foodie<span>Hub</span>
            </span>

            <p>
              New to FoodieHub?{" "}
              <Link to="/register">Create account</Link>
            </p>
          </div>

          <div className="auth-form-container">
            <div className="auth-form-heading">
              <span className="auth-form-eyebrow">
                WELCOME BACK
              </span>

              <h2>Sign in to your account</h2>

              <p>
                Enter your details to continue your delicious
                journey with us.
              </p>
            </div>

            {error && (
              <div className="auth-alert auth-alert-error">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="premium-auth-form">
              <div className="auth-input-group">
                <label htmlFor="login-email">Email Address</label>

                <div className="auth-input-box">
                  <Mail size={18} />
                  <input
                    id="login-email"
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
                <label htmlFor="login-password">Password</label>

                <div className="auth-input-box">
                  <LockKeyhole size={18} />
                  <input
                    id="login-password"
                    type="password"
                    name="password"
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={handleChange}
                    autoComplete="current-password"
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                className="auth-submit-btn"
                disabled={loading}
              >
                {loading ? "Signing in..." : "Sign In"}
                {!loading && <ArrowRight size={18} />}
              </button>
            </form>

            <div className="auth-security-note">
              <ShieldCheck size={17} />
              <span>Your account information is protected.</span>
            </div>

            <div className="auth-form-bottom">
              Don't have an account?{" "}
              <Link to="/register">Create one now</Link>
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

export default Login;
