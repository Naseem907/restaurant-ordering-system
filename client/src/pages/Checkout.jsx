
import { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import { useCart } from "../context/CartContext";
import {
  MapPin,
  Phone,
  User,
  CreditCard,
  ShoppingBag,
  ShieldCheck,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Truck,
} from "lucide-react";

function Checkout() {
  const { cartItems, cartTotal } = useCart();

  const [customer, setCustomer] = useState({
    name: "",
    phone: "",
    address: "",
    paymentMethod: "Cash on Delivery",
  });

  const [submitted, setSubmitted] = useState(false);

  function handleChange(e) {
    setCustomer({
      ...customer,
      [e.target.name]: e.target.value,
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (cartItems.length === 0) {
      return;
    }

    // Frontend demonstration only.
    // Backend order integration will be added separately.
    setSubmitted(true);
  }

  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <>
      <Navbar />

      <main className="premium-checkout-page">
        <section className="premium-checkout-hero">
          <div className="premium-checkout-hero-inner">
            <div>
              <span className="checkout-eyebrow">ALMOST THERE</span>
              <h1>Complete Your <span>Order.</span></h1>
              <p>Just a few details between you and your favorite food.</p>
            </div>

            <div className="checkout-hero-icon">
              <ShoppingBag size={54} strokeWidth={1.2} />
            </div>
          </div>
        </section>

        <section className="premium-checkout-content">
          {submitted ? (
            <div className="premium-checkout-message">
              <div className="checkout-message-icon">
                <CheckCircle2 size={48} />
              </div>
              <span className="checkout-eyebrow">DETAILS RECEIVED</span>
              <h2>Thank you, {customer.name}!</h2>
              <p>
                Your checkout details have been received successfully in
                this frontend demonstration.
              </p>
              <div className="checkout-demo-notice">
                <ShieldCheck size={19} />
                <span>
                  No order has been saved yet. Backend order integration
                  will be our next step.
                </span>
              </div>
              <Link to="/menu" className="premium-checkout-action">
                Back to Menu <ArrowRight size={18} />
              </Link>
            </div>
          ) : cartItems.length === 0 ? (
            <div className="premium-checkout-message">
              <div className="checkout-message-icon">
                <ShoppingBag size={45} />
              </div>
              <span className="checkout-eyebrow">YOUR CART IS EMPTY</span>
              <h2>Nothing to checkout yet.</h2>
              <p>Add some delicious food to your cart before placing an order.</p>
              <Link to="/menu" className="premium-checkout-action">
                Explore Our Menu <ArrowRight size={18} />
              </Link>
            </div>
          ) : (
            <>
              <div className="checkout-page-heading">
                <div>
                  <span className="checkout-section-label">SECURE CHECKOUT</span>
                  <h2>Delivery & Payment</h2>
                  <p>Enter your details carefully to complete your order.</p>
                </div>

                <Link to="/cart" className="checkout-return-link">
                  <ArrowLeft size={16} />
                  Back to Cart
                </Link>
              </div>

              <div className="premium-checkout-layout">
                <form className="premium-checkout-form" onSubmit={handleSubmit}>
                  <div className="checkout-form-section">
                    <div className="checkout-form-heading">
                      <div className="checkout-form-icon">
                        <MapPin size={20} />
                      </div>
                      <div>
                        <h3>Delivery Information</h3>
                        <p>Where should we deliver your order?</p>
                      </div>
                    </div>

                    <div className="checkout-field">
                      <label htmlFor="name">Full Name</label>
                      <div className="checkout-input-wrapper">
                        <User size={18} />
                        <input
                          id="name"
                          type="text"
                          name="name"
                          placeholder="Enter your full name"
                          value={customer.name}
                          onChange={handleChange}
                          autoComplete="name"
                          required
                        />
                      </div>
                    </div>

                    <div className="checkout-field">
                      <label htmlFor="phone">Phone Number</label>
                      <div className="checkout-input-wrapper">
                        <Phone size={18} />
                        <input
                          id="phone"
                          type="tel"
                          name="phone"
                          placeholder="03XXXXXXXXX"
                          value={customer.phone}
                          onChange={handleChange}
                          pattern="03[0-9]{9}"
                          title="Enter a valid Pakistani mobile number, e.g. 03001234567"
                          autoComplete="tel"
                          required
                        />
                      </div>
                      <span className="checkout-field-hint">
                        Enter your 11-digit Pakistani mobile number.
                      </span>
                    </div>

                    <div className="checkout-field">
                      <label htmlFor="address">Complete Delivery Address</label>
                      <div className="checkout-textarea-wrapper">
                        <MapPin size={18} />
                        <textarea
                          id="address"
                          name="address"
                          placeholder="House number, street, area, city..."
                          rows="4"
                          value={customer.address}
                          onChange={handleChange}
                          autoComplete="street-address"
                          required
                        />
                      </div>
                    </div>
                  </div>

                  <div className="checkout-form-section payment-section">
                    <div className="checkout-form-heading">
                      <div className="checkout-form-icon">
                        <CreditCard size={20} />
                      </div>
                      <div>
                        <h3>Payment Method</h3>
                        <p>Choose how you would like to pay.</p>
                      </div>
                    </div>

                    <label
                      className={`payment-option ${
                        customer.paymentMethod === "Cash on Delivery"
                          ? "selected"
                          : ""
                      }`}
                    >
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="Cash on Delivery"
                        checked={customer.paymentMethod === "Cash on Delivery"}
                        onChange={handleChange}
                      />
                      <span className="payment-option-icon">
                        <Truck size={21} />
                      </span>
                      <span className="payment-option-text">
                        <strong>Cash on Delivery</strong>
                        <small>Pay when your order arrives.</small>
                      </span>
                      <span className="payment-radio"></span>
                    </label>

                    <label
                      className={`payment-option ${
                        customer.paymentMethod === "Online Payment"
                          ? "selected"
                          : ""
                      }`}
                    >
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="Online Payment"
                        checked={customer.paymentMethod === "Online Payment"}
                        onChange={handleChange}
                      />
                      <span className="payment-option-icon">
                        <CreditCard size={21} />
                      </span>
                      <span className="payment-option-text">
                        <strong>Online Payment</strong>
                        <small>Coming soon — not currently available.</small>
                      </span>
                      <span className="payment-radio"></span>
                    </label>

                    <div className="checkout-payment-notice">
                      Online payment is not yet integrated. Select Cash on
                      Delivery for the currently supported checkout demo.
                    </div>
                  </div>

                  <button type="submit" className="premium-place-order-btn">
                    Place Order <ArrowRight size={19} />
                  </button>

                  <div className="checkout-privacy-note">
                    <ShieldCheck size={17} />
                    Your checkout information is used for this order demo.
                  </div>
                </form>

                <aside className="premium-checkout-summary">
                  <div className="checkout-summary-title">
                    <span className="checkout-section-label">ORDER OVERVIEW</span>
                    <h3>Your Order <span>({totalItems})</span></h3>
                  </div>

                  <div className="checkout-summary-items">
                    {cartItems.map((item) => (
                      <div className="premium-checkout-item" key={item.id}>
                        <div className="checkout-item-image">
                          <img src={item.image} alt={item.name} />
                          <span>{item.quantity}</span>
                        </div>

                        <div className="checkout-item-info">
                          <strong>{item.name}</strong>
                          <span>{item.category}</span>
                        </div>

                        <strong className="checkout-item-price">
                          Rs. {(item.price * item.quantity).toLocaleString("en-PK")}
                        </strong>
                      </div>
                    ))}
                  </div>

                  <div className="checkout-summary-calculation">
                    <div>
                      <span>Subtotal</span>
                      <strong>Rs. {cartTotal.toLocaleString("en-PK")}</strong>
                    </div>
                    <div>
                      <span>Delivery Fee</span>
                      <strong className="checkout-delivery-pending">
                        At checkout
                      </strong>
                    </div>
                  </div>

                  <div className="checkout-summary-grand-total">
                    <span>Total</span>
                    <strong>Rs. {cartTotal.toLocaleString("en-PK")}</strong>
                  </div>

                  <p className="checkout-total-caption">
                    Delivery charges, if applicable, will be confirmed separately.
                  </p>

                  <div className="checkout-delivery-card">
                    <Clock size={20} />
                    <div>
                      <strong>Freshly prepared</strong>
                      <span>Your food is prepared after ordering.</span>
                    </div>
                  </div>

                  <Link to="/cart" className="checkout-edit-cart">
                    <ArrowLeft size={15} />
                    Edit your cart
                  </Link>
                </aside>
              </div>
            </>
          )}
        </section>
      </main>
    </>
  );
}

export default Checkout;
