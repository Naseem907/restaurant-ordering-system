
import Navbar from "../components/Navbar";
import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";
import { Plus, Minus, Trash2, ShoppingBag } from "lucide-react";

function Cart() {
  const {
    cartItems,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    cartTotal,
  } = useCart();

  return (
    <>
      <Navbar />

      <main className="cart-page">
        <div className="cart-heading">
          <span>YOUR ORDER</span>
          <h1>Shopping Cart</h1>
          <p>Review your delicious selections.</p>
        </div>

        {cartItems.length === 0 ? (
          <div className="empty-cart">
            <ShoppingBag size={60} />
            <h2>Your cart is empty!</h2>
            <p>You haven't added any food items yet.</p>
            <Link to="/menu" className="primary-btn">
              Explore Menu
            </Link>
          </div>
        ) : (
          <div className="cart-layout">
            <div className="cart-items">
              {cartItems.map((item) => (
                <div className="cart-item" key={item.id}>
                  <img src={item.image} alt={item.name} />

                  <div className="cart-item-details">
                    <h3>{item.name}</h3>
                    <p>{item.category}</p>

                    <strong>
                      Rs. {item.price.toLocaleString("en-PK")}
                    </strong>

                    <div className="quantity-controls">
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

                  <div className="cart-item-actions">
                    <strong>
                      Rs. {(item.price * item.quantity).toLocaleString("en-PK")}
                    </strong>

                    <button
                      className="remove-btn"
                      onClick={() => removeFromCart(item.id)}
                    >
                      <Trash2 size={17} />
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="cart-summary">
              <h2>Order Summary</h2>

              <div className="summary-row">
                <span>Items</span>
                <strong>
                  {cartItems.reduce(
                    (total, item) => total + item.quantity,
                    0
                  )}
                </strong>
              </div>

              <div className="summary-row">
                <span>Subtotal</span>
                <strong>
                  Rs. {cartTotal.toLocaleString("en-PK")}
                </strong>
              </div>

              <div className="summary-row">
                <span>Delivery</span>
                <strong>Calculated at checkout</strong>
              </div>

              <div className="summary-total">
                <span>Total</span>
                <strong>
                  Rs. {cartTotal.toLocaleString("en-PK")}
                </strong>
              </div>

             <Link to="/checkout" className="checkout-btn">
  Proceed to Checkout
</Link>

              <Link to="/menu" className="continue-shopping">
                Continue Shopping
              </Link>
            </div>
          </div>
        )}
      </main>
    </>
  );
}

export default Cart;
