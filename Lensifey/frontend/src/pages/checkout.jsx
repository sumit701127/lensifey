import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Checkout.css";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const STATE_CITY_MAP = {
  Assam: ["Guwahati", "Dibrugarh", "Silchar", "Jorhat", "Tezpur"],
  "West Bengal": ["Kolkata", "Howrah", "Durgapur", "Siliguri"],
  Bihar: ["Patna", "Gaya", "Bhagalpur"],
  Delhi: ["New Delhi"],
  Maharashtra: ["Mumbai", "Pune", "Nagpur"],
};

const Checkout = ({ cartItems, onOrderSuccess, setCart }) => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    address: "",
    city: "",
    state: "",
    zipCode: "",
    paymentMethod: "cod",
    cardNumber: "",
    cardExpiry: "",
    cardCVV: "",
    upiId: "",
    saveInfo: false,
  });

  const [orderPlaced, setOrderPlaced] = useState(false);
  const [loading, setLoading] = useState(false);
  const [orderId, setOrderId] = useState(null);
  const [orderSummary, setOrderSummary] = useState({
    items: [],
    subtotal: 0,
    tax: 0,
    shippingFee: 0,
    total: 0,
  });
  const [activeStep, setActiveStep] = useState("shipping");
  const [discountInfo, setDiscountInfo] = useState({
    newUser: 0,
    tiered: 0,
    eligible: false
  });

  useEffect(() => {
    const checkNewUser = async () => {
      const user = JSON.parse(localStorage.getItem("user"));
      if (user && user.token) {
        try {
          const res = await fetch("http://localhost:5000/api/v1/orders/order-count", {
            headers: { "Authorization": `Bearer ${user.token}` }
          });
          const data = await res.json();
          if (data.count === 0) {
            setDiscountInfo(prev => ({ ...prev, eligible: true }));
          }
        } catch (err) {
          console.error("Error checking new user:", err);
        }
      }
    };
    checkNewUser();
  }, []);

  useEffect(() => {
    if (cartItems.length > 0) {
      const grouped = cartItems.reduce((acc, item) => {
        const existing = acc.find((i) => i._id === item._id);
        if (existing) {
          existing.quantity += 1;
        } else {
          acc.push({ ...item, quantity: 1 });
        }
        return acc;
      }, []);

      const subtotal = grouped.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
      );
      
      // Tiered Discount Logic
      let tieredDiscount = 0;
      if (subtotal > 3000) tieredDiscount = subtotal * 0.15;
      else if (subtotal > 1500) tieredDiscount = subtotal * 0.1;

      // New User Discount
      const newUserDiscount = discountInfo.eligible ? 200 : 0;
      
      const totalDiscount = tieredDiscount + newUserDiscount;
      const tax = (subtotal - totalDiscount) * 0.1;
      const shippingFee = (subtotal - totalDiscount) > 500 ? 0 : 50;
      const total = subtotal - totalDiscount + tax + shippingFee;

      setOrderSummary({
        items: [...grouped],
        subtotal,
        tax,
        shippingFee,
        total,
        tieredDiscount,
        newUserDiscount,
        totalDiscount
      });
    }
  }, [cartItems, discountInfo.eligible]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
      ...(name === "state" && { city: "" }), // reset city when state changes
    }));
  };
  const validateForm = () => {
    const { name, email, city, state, zipCode } = form;

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const zipCodeRegex = /^\d{5,6}$/;
    const alphaRegex = /^[A-Za-z\s]+$/;

    if (!name.trim()) {
      toast.error("Name is required.");
      return false;
    }
    if (!alphaRegex.test(name)) {
      toast.error("Name should only contain letters.");
      return false;
    }
    if (!emailRegex.test(email)) {
      toast.error("Please enter a valid email address.");
      return false;
    }
    if (!state) return toast.error("State is required."), false;
    if (!city) return toast.error("City is required."), false;
    if (!zipCodeRegex.test(zipCode))
      return toast.error("Invalid zip code."), false;

    return true;
  };

  const handleRazorpayPayment = async () => {
    try {
      // 1️⃣ Create Razorpay order
      const res = await fetch(
        "http://localhost:5000/api/v1/orders/razorpay/create-order",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ amount: orderSummary.total }),
        }
      );

      const order = await res.json();

      // 2️⃣ Open Razorpay checkout
      const options = {
        key: "rzp_test_RyxudEub6CzUMr", // 🔴 YOUR KEY ID
        amount: order.amount,
        currency: "INR",
        name: "Lensifey", 
        description: "Order Payment",
        order_id: order.id,
        handler: async function (response) {
          // 3️⃣ Verify payment
          const verifyRes = await fetch(
            "http://localhost:5000/api/v1/orders/razorpay/verify",
            {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(response),
            }
          );

          const verifyData = await verifyRes.json();

          if (verifyData.success) {
            toast.success("Payment successful!");
            handleSubmit(); // 🔥 place order after payment
          } else {
            toast.error("Payment verification failed");
          }
        },
        prefill: {
          name: form.name,
          email: form.email,
        },
        theme: {
          color: "#8a4baf",
        },
      };

      const razor = new window.Razorpay(options);
      razor.open();
    } catch (error) {
      toast.error("Payment failed");
      console.error(error);
    }
  };

  const handleSubmit = async () => {
    setLoading(true);

    if (!validateForm()) {
      setLoading(false);
      return;
    }
    const { name, email, address, city, state, zipCode, paymentMethod } = form;

    if (!name || !email || !address || !city || !state || !zipCode) {
      toast.error("Please fill in all required fields.");
      setLoading(false);
      return;
    }

    try {
      const user = localStorage.getItem("user")
        ? JSON.parse(localStorage.getItem("user"))
        : null;
      const token = localStorage.getItem("token") || user?.token;

      const res = await fetch("http://localhost:5000/api/v1/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(token && { Authorization: `Bearer ${token}` }),
        },
        body: JSON.stringify({
          user: user?._id || null,
          products: orderSummary.items.map((item) => ({
            product: item._id,
            name: item.name,
            price: item.price,
            quantity: item.quantity,
          })),
          totalPrice: orderSummary.total,
          address: `${form.address}, ${form.city}, ${form.state} - ${form.zipCode}`,
          paymentMethod: form.paymentMethod === "cod" ? "cod" : "razorpay",
          guestDetails: user ? null : { name: form.name, email: form.email },
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Failed to create order");
      }
      setOrderPlaced(true);
      setOrderId(data._id);

      if (onOrderSuccess) onOrderSuccess(data._id);
      // toast.success("Order placed successfully!");
    } catch (error) {
      console.error("Order creation error:", error);
      toast.error(error.message || "Failed to place order. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleContinueShopping = () => {
    if (typeof setCart === "function") {
      setCart([]);
      localStorage.removeItem("cart");
    }
    navigate("/");
  };

  const renderOrderSummary = () => {
    return (
      <div className="order-summary-box">
        <h2>Order Summary</h2>
        {orderSummary.items.map((item) => (
          <div key={item._id} className="summary-item">
            <img src={item.image} alt={item.name} />
            <div>
              <p>{item.name}</p>
              <p>Qty: {item.quantity}</p>
              <p>₹{(item.price * item.quantity).toFixed(2)}</p>
            </div>
          </div>
        ))}
        <div className="summary-totals">
          <div className="total-row">
            <span>Subtotal:</span>
            <span>₹{orderSummary.subtotal.toFixed(2)}</span>
          </div>
          {orderSummary.newUserDiscount > 0 && (
            <div className="total-row discount-row" style={{ color: '#166534' }}>
              <span>New User Discount (Welcome!):</span>
              <span>- ₹{orderSummary.newUserDiscount.toFixed(2)}</span>
            </div>
          )}
          {orderSummary.tieredDiscount > 0 && (
            <div className="total-row discount-row" style={{ color: '#166534' }}>
              <span>Loyalty Discount ({orderSummary.subtotal > 3000 ? '15%' : '10%'}):</span>
              <span>- ₹{orderSummary.tieredDiscount.toFixed(2)}</span>
            </div>
          )}
          <div className="total-row">
            <span>Shipping:</span>
            <span>₹{orderSummary.shippingFee.toFixed(2)}</span>
          </div>
          <div className="total-row">
            <span>Tax (10%):</span>
            <span>₹{orderSummary.tax.toFixed(2)}</span>
          </div>
          <div className="total-row grand-total">
            <strong>Total:</strong>
            <strong>₹{orderSummary.total.toFixed(2)}</strong>
          </div>
          {(orderSummary.totalDiscount || 0) > 0 && (
            <p className="savings-msg" style={{ fontSize: '0.85rem', color: '#166534', textAlign: 'right', fontWeight: '600' }}>
              🎉 You saved ₹{orderSummary.totalDiscount.toFixed(2)} on this order!
            </p>
          )}
        </div>
      </div>
    );
  };

  if (cartItems.length === 0 && !orderPlaced) {
    return (
      <div className="empty-cart-container">
        <div className="empty-cart">
          <img src="/images/empty-cart.png" alt="Empty cart" />
          <h2>Your cart is empty</h2>
          <p>Add items to your cart before checking out</p>
          <button
            className="continue-shopping-btn"
            onClick={handleContinueShopping}
          >
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  if (orderPlaced && orderId) {
    return (
      <section className="order-confirmation">
        <div className="confirmation-container">
          <div className="confirmation-header">
            <div className="confirmation-icon">✓</div>
            <h1>Order Confirmed!</h1>
            <p className="confirmation-id">Order #: {orderId}</p>
          </div>

          <div className="confirmation-details">
            <div className="detail-section">
              <h3>Delivery Address</h3>
              <p>{form.name}</p>
              <p>{form.address}</p>
              <p>
                {form.city}, {form.state} - {form.zipCode}
              </p>
            </div>

            <div className="detail-section">
              <h3>Payment Method</h3>
              <p>
                {form.paymentMethod === "cod"
                  ? "Cash on Delivery"
                  : form.paymentMethod === "upi"
                  ? `UPI (${form.upiId})`
                  : `Card`}
              </p>
            </div>

            {renderOrderSummary()}
          </div>

          <div className="confirmation-actions">
            {/* <button
              className="track-order-btn"
              onClick={() => navigate(`/tracking/${orderId}`)}
            >
              Track Order
            </button> */}
            <button
              className="continue-shopping-btn"
              onClick={handleContinueShopping}
            >
              Continue Shopping
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <div className="amazon-checkout">
      <div className="checkout-header">
        <img src="/images/logo.png" alt="Logo" className="checkout-logo" />
        <div className="checkout-steps">
          <div className={`step ${activeStep === "shipping" ? "active" : ""}`}>
            <span>1</span>
            <p>Shipping</p>
          </div>
          <div className={`step ${activeStep === "payment" ? "active" : ""}`}>
            <span>2</span>
            <p>Payment</p>
          </div>
          <div className={`step ${activeStep === "review" ? "active" : ""}`}>
            <span>3</span>
            <p>Review</p>
          </div>
        </div>
        <div className="secure-checkout">
          <span className="lock-icon">🔒</span>
          <span>Secure Checkout</span>
        </div>
      </div>

      <div className="checkout-container">
        <div className="checkout-left">
          {activeStep === "shipping" && (
            <form className="shipping-form">
              <h2>Shipping Information</h2>
              <div className="form-group">
                <label htmlFor="name">Full Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="address">Address</label>
                <input
                  type="text"
                  id="address"
                  name="address"
                  value={form.address}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-row">
                {/* STATE */}
                <div className="form-group">
                  <label htmlFor="state">State</label>
                  <select
                    id="state"
                    name="state"
                    value={form.state}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select State</option>
                    {Object.keys(STATE_CITY_MAP).map((stateName) => (
                      <option key={stateName} value={stateName}>
                        {stateName}
                      </option>
                    ))}
                  </select>
                </div>

                {/* CITY */}
                <div className="form-group">
                  <label htmlFor="city">City</label>
                  <select
                    id="city"
                    name="city"
                    value={form.city}
                    onChange={handleChange}
                    required
                    disabled={!form.state}
                  >
                    <option value="">Select City</option>
                    {form.state &&
                      STATE_CITY_MAP[form.state].map((city) => (
                        <option key={city} value={city}>
                          {city}
                        </option>
                      ))}
                  </select>
                </div>

                {/* ZIP */}
                <div className="form-group">
                  <label htmlFor="zipCode">Zip Code</label>
                  <input
                    type="text"
                    id="zipCode"
                    name="zipCode"
                    value={form.zipCode}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <button
                type="button"
                className="continue-btn"
                onClick={() => {
                  if (validateForm()) setActiveStep("payment");
                }}
              >
                Continue to Payment
              </button>
            </form>
          )}

          {activeStep === "payment" && (
            <div className="payment-form">
              <h2>Payment Method</h2>
              <div className="form-group">
                <label>
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="cod"
                    checked={form.paymentMethod === "cod"}
                    onChange={handleChange}
                  />
                  Cash on Delivery (COD)
                </label>
                <label>
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="card"
                    checked={form.paymentMethod === "card"}
                    onChange={handleChange}
                  />
                  Credit/Debit Card
                </label>
                <label>
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="upi"
                    checked={form.paymentMethod === "upi"}
                    onChange={handleChange}
                  />
                  UPI
                </label>
              </div>

              {/* {form.paymentMethod === "card" && (
                <div className="card-details">
                  <div className="form-group">
                    <label htmlFor="cardNumber">Card Number</label>
                    <input
                      type="text"
                      id="cardNumber"
                      name="cardNumber"
                      value={form.cardNumber}
                      onChange={handleChange}
                      placeholder="1234 5678 9012 3456"
                    />
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="cardExpiry">Expiry</label>
                      <input
                        type="text"
                        id="cardExpiry"
                        name="cardExpiry"
                        value={form.cardExpiry}
                        onChange={handleChange}
                        placeholder="MM/YY"
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="cardCVV">CVV</label>
                      <input
                        type="text"
                        id="cardCVV"
                        name="cardCVV"
                        value={form.cardCVV}
                        onChange={handleChange}
                        placeholder="123"
                      />
                    </div>
                  </div>
                </div>
              )} */}

              {form.paymentMethod === "upi" && (
                <div className="form-group">
                  <label htmlFor="upiId">UPI ID</label>
                  <input
                    type="text"
                    id="upiId"
                    name="upiId"
                    value={form.upiId}
                    onChange={handleChange}
                    placeholder="example@upi"
                  />
                </div>
              )}

              <button
                type="button"
                className="continue-btn"
                onClick={() => setActiveStep("review")}
              >
                Review Order
              </button>
            </div>
          )}

          {activeStep === "review" && (
            <div className="review-section">
              <h2>Review Your Order</h2>

              <div className="review-group">
                <h3>Shipping Information</h3>
                <p>
                  <strong>Name:</strong> {form.name}
                </p>
                <p>
                  <strong>Email:</strong> {form.email}
                </p>
                <p>
                  <strong>Address:</strong> {form.address}, {form.city},{" "}
                  {form.state} - {form.zipCode}
                </p>
              </div>

              <div className="review-group">
                <h3>Payment Method</h3>
                <p>
                  {form.paymentMethod === "cod"
                    ? "Cash on Delivery"
                    : form.paymentMethod === "upi"
                    ? `UPI - ${form.upiId}`
                    : `Card`}
                  {/* : `Card ending in ${form.cardNumber?.slice(-4)}`} */}
                </p>
              </div>

              <button
                className="place-order-btn"
                onClick={() =>
                  form.paymentMethod === "cod"
                    ? handleSubmit()
                    : handleRazorpayPayment()
                }
                disabled={loading}
              >
                {loading ? "Processing..." : "Confirm & Pay"}
              </button>
            </div>
          )}
        </div>

        <div className="checkout-right">{renderOrderSummary()}</div>
      </div>
      {/* <ToastContainer position="bottom-right" autoClose={3000} /> */}
    </div>
  );
};

export default Checkout;
