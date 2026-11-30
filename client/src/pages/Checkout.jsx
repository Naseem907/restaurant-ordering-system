
import { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import { useCart } from "../context/CartContext";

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
    // We will connect this form to the backend next.
    setSubmitted(true);
  }

  return (
    <>
      <Navbar />

      <main className="checkout-page">
        <div className="checkout-heading">
          <span>FOODIEHUB</span>
          <h1>Checkout</h1>
          <p>Complete your details to continue.</p>
        </div>

        {submitted ? (
          <div className="checkout-success">
            <h2>Thank you, {customer.name}!</h2>
            <p>
              Your checkout details have been received in this
              frontend demonstration.
            </p>
            <p>
              No order has been saved yet. Backend integration
              is our next step.
            </p>
            <Link to="/menu" className="primary-btn">
              Back to Menu
            </Link>
          </div>
        ) : cartItems.length === 0 ? (
          <div className="checkout-success">
            <h2>Your cart is empty</h2>
            <p>Please add some food before checkout.</p>
            <Link to="/menu" className="primary-btn">
              Explore Menu
            </Link>
          </div>
        ) : (
          <div className="checkout-layout">
            <form className="checkout-form" onSubmit={handleSubmit}>
              <h2>Delivery Information</h2>

              <label htmlFor="name">Full Name</label>
              <input
                id="name"
                type="text"
                name="name"
                placeholder="Enter your full name"
                value={customer.name}
                onChange={handleChange}
                required
              />

              <label htmlFor="phone">Phone Number</label>
              <input
                id="phone"
                type="tel"
                name="phone"
                placeholder="03XXXXXXXXX"
                value={customer.phone}
                onChange={handleChange}
                pattern="03[0-9]{9}"
                title="Enter a valid Pakistani mobile number, e.g. 03001234567"
                required
              />

              <label htmlFor="address">Delivery Address</label>
              <textarea
                id="address"
                name="address"
                placeholder="Enter your complete delivery address"
                rows="4"
                value={customer.address}
                onChange={handleChange}
                required
              />

              <label htmlFor="paymentMethod">Payment Method</label>
              <select
                id="paymentMethod"
                name="paymentMethod"
                value={customer.paymentMethod}
                onChange={handleChange}
              >
                <option value="Cash on Delivery">
                  Cash on Delivery
                </option>
                <option value="Online Payment">
                  Online Payment (coming soon)
                </option>
              </select>

              <button type="submit" className="checkout-btn">
                Place Order
              </button>
            </form>

            <div className="checkout-summary">
              <h2>Your Order</h2>

              {cartItems.map((item) => (
                <div className="checkout-item" key={item.id}>
                  <span>
                    {item.name} × {item.quantity}
                  </span>
                  <strong>
                    Rs. {(item.price * item.quantity).toLocaleString("en-PK")}
                  </strong>
                </div>
              ))}

              <div className="checkout-total">
                <span>Total</span>
                <strong>
                  Rs. {cartTotal.toLocaleString("en-PK")}
                </strong>
              </div>

              <Link to="/cart" className="continue-shopping">
                Back to Cart
              </Link>
            </div>
          </div>
        )}
      </main>
    </>
  );
}

export default Checkout;
