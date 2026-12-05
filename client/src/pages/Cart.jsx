
import Navbar from "../components/Navbar";
import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";
import {
  Plus,
  Minus,
  Trash2,
  ShoppingBag,
  ArrowRight,
  ArrowLeft,
  ShieldCheck,
  Truck,
} from "lucide-react";

function Cart() {
  const {
    cartItems,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    cartTotal,
  } = useCart();

  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <>
      <Navbar />

      <main className="premium-cart-page">
        <section className="premium-cart-hero">
          <div className="premium-cart-hero-inner">
            <div>
              <span className="cart-eyebrow">YOUR FOODIEHUB ORDER</span>
              <h1>Your Shopping <span>Cart.</span></h1>
              <p>Good food is just a few steps away. Review your selection before checkout.</p>
            </div>

            <div className="cart-hero-icon">
              <ShoppingBag size={58} strokeWidth={1.2} />
              <span>{totalItems}</span>
            </div>
          </div>
        </section>

        <section className="premium-cart-content">
          <div className="cart-topline">
            <div>
              <span className="cart-section-label">YOUR SELECTION</span>
              <h2>Order Details <span>({totalItems} items)</span></h2>
            </div>

            <Link to="/menu" className="cart-back-link">
              <ArrowLeft size={16} />
              Continue Shopping
            </Link>
          </div>

          {cartItems.length === 0 ? (
            <div className="premium-empty-cart">
              <div className="empty-cart-icon">
                <ShoppingBag size={42} />
              </div>
              <span className="cart-section-label">NOTHING HERE YET</span>
              <h2>Your cart is waiting!</h2>
              <p>Looks like you haven't added anything delicious to your cart yet.</p>
              <Link to="/menu" className="premium-shop-btn">
                Explore Our Menu <ArrowRight size={18} />
              </Link>
            </div>
          ) : (
            <div className="premium-cart-layout">
              <div className="premium-cart-items">
                {cartItems.map((item) => (
                  <article className="premium-cart-item" key={item.id}>
                    <div className="premium-cart-image">
                      <img src={item.image} alt={item.name} />
                    </div>

                    <div className="premium-cart-details">
                      <span className="premium-food-category">{item.category}</span>
                      <h3>{item.name}</h3>
                      <p>Freshly prepared with quality ingredients.</p>

                      <div className="premium-quantity-control">
                        <button
                          onClick={() => decreaseQuantity(item.id)}
                          aria-label={`Decrease ${item.name} quantity`}
                        >
                          <Minus size={15} />
                        </button>

                        <span>{item.quantity}</span>

                        <button
                          onClick={() => increaseQuantity(item.id)}
                          aria-label={`Increase ${item.name} quantity`}
                        >
                          <Plus size={15} />
                        </button>
                      </div>
                    </div>

                    <div className="premium-cart-item-end">
                      <strong className="premium-item-total">
                        Rs. {(item.price * item.quantity).toLocaleString("en-PK")}
                      </strong>
                      <span className="premium-unit-price">
                        Rs. {item.price.toLocaleString("en-PK")} / item
                      </span>

                      <button
                        className="premium-remove-btn"
                        onClick={() => removeFromCart(item.id)}
                      >
                        <Trash2 size={15} />
                        Remove
                      </button>
                    </div>
                  </article>
                ))}
              </div>

              <aside className="premium-order-summary">
                <div className="summary-heading">
                  <span className="cart-section-label">YOUR BILL</span>
                  <h2>Order Summary</h2>
                </div>

                <div className="premium-summary-row">
                  <span>Items ({totalItems})</span>
                  <strong>Rs. {cartTotal.toLocaleString("en-PK")}</strong>
                </div>

                <div className="premium-summary-row">
                  <span>Subtotal</span>
                  <strong>Rs. {cartTotal.toLocaleString("en-PK")}</strong>
                </div>

                <div className="premium-summary-row">
                  <span>Delivery fee</span>
                  <span className="delivery-note">At checkout</span>
                </div>

                <div className="premium-summary-divider"></div>

                <div className="premium-summary-total">
                  <span>Estimated Total</span>
                  <strong>Rs. {cartTotal.toLocaleString("en-PK")}</strong>
                </div>

                <p className="premium-summary-caption">
                  Delivery charges, if applicable, will be confirmed at checkout.
                </p>

                <Link to="/checkout" className="premium-checkout-btn">
                  Proceed to Checkout <ArrowRight size={19} />
                </Link>

                <div className="premium-secure-note">
                  <ShieldCheck size={17} />
                  <span>Safe and secure checkout</span>
                </div>

                <div className="premium-delivery-note">
                  <Truck size={19} />
                  <div>
                    <strong>Freshness at your doorstep</strong>
                    <span>Prepared fresh for your order</span>
                  </div>
                </div>
              </aside>
            </div>
          )}
        </section>
      </main>
    </>
  );
}

export default Cart;
