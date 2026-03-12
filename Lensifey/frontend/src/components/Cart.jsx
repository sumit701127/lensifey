import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Cart.css";

const Cart = ({ cartItems, onRemoveFromCart, onUpdateQuantity }) => {
  // window.scrollTo(0, 0);
  const navigate = useNavigate();

  // Group cart items by _id and sort for stable order
  const groupedItems = cartItems
    .reduce((acc, item) => {
      const existing = acc.find((i) => i._id === item._id);
      if (existing) {
        existing.quantity += 1;
      } else {
        acc.push({ ...item, quantity: 1 });
      }
      return acc;
    }, [])
    .sort((a, b) => a._id.localeCompare(b._id)); // Stable sort by _id

  const total = groupedItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const handleIncrease = (itemId) => {
    const item = groupedItems.find((i) => i._id === itemId);
    if (item && item.quantity < 5) {
      onUpdateQuantity(itemId, item.quantity + 1);
    }
  };

  const handleDecrease = (itemId) => {
    const item = groupedItems.find((i) => i._id === itemId);
    if (item) {
      if (item.quantity > 1) {
        onUpdateQuantity(itemId, item.quantity - 1);
      } else {
        onRemoveFromCart(itemId);
      }
    }
  };

  const handleCheckout = () => {
    const user = localStorage.getItem("user");
    if (!user) {
      navigate("/login?redirect=/checkout");
    } else {
      navigate("/checkout");
    }
  };

  return (
    <section className="cart">
      <h2 className="cart-heading">🛒 Your Cart</h2>

      {groupedItems.length === 0 ? (
        <p className="empty-cart-message">Your cart is currently empty.</p>
      ) : (
        <>
          <ul className="cart-list">
            {groupedItems.map((item) => (
              <li key={item._id} className="cart-item">
                <img
                  src={
                    item.image ||
                    `https://via.placeholder.com/80?text=${item.name}`
                  }
                  alt={item.name}
                  className="cart-item-image"
                />
                <div className="cart-item-info">
                  <h4 className="cart-item-name">{item.name}</h4>
                  <p className="cart-item-price">₹ {item.price.toFixed(2)}</p>
                  <div className="quantity-controls">
                    <button
                      className="quantity-btn"
                      onClick={() => handleDecrease(item._id)}
                    >
                      -
                    </button>
                    <span className="item-quantity">{item.quantity}</span>
                    <button
                      className="quantity-btn"
                      onClick={() => handleIncrease(item._id)}
                      disabled={item.quantity >= 5}
                    >
                      +
                    </button>
                    <button
                      className="remove-btn"
                      onClick={() => onRemoveFromCart(item._id)}
                    >
                      Remove
                    </button>
                  </div>
                  <p className="item-total">
                    Item Total: ₹ {(item.price * item.quantity).toFixed(2)}
                  </p>
                </div>
              </li>
            ))}
          </ul>

          <div className="cart-total">
            <h3>Total: ₹ {total.toFixed(2)}</h3>
            <button className="checkout-btn" onClick={handleCheckout}>
              Proceed to Checkout
            </button>
          </div>
        </>
      )}
    </section>
  );
};

export default React.memo(Cart); // Optimize re-renders