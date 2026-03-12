import React, { useEffect, useState, useRef } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import "../styles/TrackOrder.css";

const STATUS_STEPS = ["pending", "processing", "shipped", "delivered"];

const TrackOrder = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const pollingRef = useRef(null);
  const [reviewModal, setReviewModal] = useState({
    show: false,
    productId: null,
    orderId: null,
    productName: "",
    rating: 5,
    comment: ""
  });

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    try {
      const user = JSON.parse(localStorage.getItem("user"));
      const token = user.token || localStorage.getItem("token");

      await axios.post("http://localhost:5000/api/v1/reviews", {
        productId: reviewModal.productId,
        orderId: reviewModal.orderId,
        rating: reviewModal.rating,
        comment: reviewModal.comment
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });

      toast.success("Review submitted! Thank you for your feedback.");
      setReviewModal({ ...reviewModal, show: false });
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to submit review");
    }
  };

  const fetchOrders = async (isBackgroundPoll = false) => {
    try {
      const userStr = localStorage.getItem("user");
      if (!userStr) {
        if (!isBackgroundPoll) navigate("/login");
        return;
      }
      const user = JSON.parse(userStr);
      const token = user.token || localStorage.getItem("token");

      if (!token) {
         if (!isBackgroundPoll) navigate("/login");
         return;
      }

      const response = await axios.get("http://localhost:5000/api/v1/orders/user", {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      setOrders(response.data);
      if (error) setError(""); // Clear any previous errors on success
    } catch (err) {
      if (!isBackgroundPoll) {
        console.error("Order fetch error:", err);
        toast.error("Failed to fetch orders");
        setError(err.response?.data?.message || err.message || "Failed to fetch orders");
      }
    } finally {
      if (!isBackgroundPoll) {
        setLoading(false);
      }
    }
  };

  useEffect(() => {
    // Initial fetch
    fetchOrders(false);

    // Setup real-time polling every 3 seconds
    pollingRef.current = setInterval(() => {
      fetchOrders(true);
    }, 3000);

    // Cleanup interval on unmount
    return () => clearInterval(pollingRef.current);
  }, [navigate]);

  if (loading) {
    return (
      <div className="track-order-page">
        <div className="track-order-container">
          <div className="track-order-loading">
            <div className="spinner"></div>
            <p>Fetching your order details...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="track-order-page">
        <div className="track-order-container">
          <div className="track-order-empty">
            <p className="text-red-500" style={{color: '#f44336'}}>{error}</p>
            <button onClick={() => fetchOrders(false)} className="mt-4 px-6 py-2 bg-black text-white rounded-md" style={{marginTop: '16px', padding: '8px 24px', backgroundColor: '#000', color: '#fff', borderRadius: '4px', border: 'none', cursor: 'pointer'}}>Retry</button>
          </div>
        </div>
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="track-order-page">
        <div className="track-order-container">
          <div className="track-order-empty">
            <p>No orders found. It's time to treat yourself!</p>
            <button onClick={() => navigate('/products')} className="mt-4 px-8 py-3 bg-black text-white font-semibold rounded-md hover:bg-gray-800 transition" style={{marginTop: '16px', padding: '12px 32px', backgroundColor: '#000', color: '#fff', borderRadius: '4px', border: 'none', cursor: 'pointer', fontWeight: '600'}}>Start Shopping</button>
          </div>
        </div>
      </div>
    );
  }

  // Calculate the width of the progress bar based on status
  const getProgressWidth = (status) => {
    if (status === 'cancelled') return '100%';
    const idx = STATUS_STEPS.indexOf(status?.toLowerCase() || 'pending');
    if (idx === -1) return '0%';
    return `${(idx / (STATUS_STEPS.length - 1)) * 100}%`;
  };

  return (
    <div className="track-order-page">
      <div className="track-order-container">
        
        <div className="track-order-header">
          <h2>Track Your Orders</h2>
          <p>Real-time updates on your beautiful Lensifey purchases</p>
        </div>

        <div className="orders-list">
          {orders.map((order) => {
            const currentStatus = order.status?.toLowerCase() || "pending";
            const isCancelled = currentStatus === "cancelled";

            return (
              <div key={order._id} className="order-card">
                
                {/* Header block */}
                <div className="order-header">
                  <div className="order-id-group">
                    <span className="label">Order Number</span>
                    <span className="value">#{order._id.substring(0, 8).toUpperCase()}</span>
                  </div>
                  <div className="order-total">
                    <span className="label">Total Amount</span>
                    <span className="amount">₹{order.totalPrice?.toLocaleString() || 0}</span>
                  </div>
                </div>

                {/* Items loop */}
                <div className="order-items">
                  {order.products && order.products.map((productItem, idx) => (
                    <div key={idx} className="order-item">
                      <div className="item-info-flex">
                        {productItem.product?.images?.[0] ? (
                          <img src={productItem.product.images[0]} alt={productItem.product?.name || productItem.name} className="item-image" />
                        ) : (
                          <div className="item-placeholder">No Image</div>
                        )}
                        <div className="item-details">
                          <h4>{productItem.product?.name || productItem.name || "Lensifey Product"}</h4>
                          <p>Quantity: {productItem.quantity}</p>
                          {currentStatus === "delivered" && (
                            <button 
                              className="rate-product-btn"
                              onClick={() => setReviewModal({
                                show: true,
                                productId: productItem.product?._id || productItem.productId,
                                orderId: order._id,
                                productName: productItem.product?.name || productItem.name,
                                rating: 5,
                                comment: ""
                              })}
                            >
                              Rate Product
                            </button>
                          )}
                        </div>
                      </div>
                      <div className="item-price">
                        <span>₹</span>{(productItem.price * productItem.quantity).toLocaleString() || 0}
                      </div>
                    </div>
                  ))}
                </div>

                {/* The Stepper UI */}
                <div className="tracking-stepper-container">
                  <div className="stepper-wrapper">
                    <div 
                      className="stepper-progress-bar" 
                      style={{ 
                        width: getProgressWidth(currentStatus),
                        backgroundColor: isCancelled ? '#e53935' : '#000'
                      }}
                    ></div>
                    
                    {STATUS_STEPS.map((step, index) => {
                      const stepIndex = STATUS_STEPS.indexOf(step);
                      const currentIndex = STATUS_STEPS.indexOf(currentStatus);
                      
                      let stepStateClass = "";
                      if (isCancelled) {
                        stepStateClass = "cancelled";
                      } else if (stepIndex < currentIndex) {
                        stepStateClass = "completed";
                      } else if (stepIndex === currentIndex) {
                        stepStateClass = "active";
                      }

                      return (
                        <div key={step} className={`step-item ${stepStateClass}`}>
                          <div className="step-circle">
                            <span>{index + 1}</span>
                          </div>
                          <span className="step-label">{step}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Order Footer */}
                <div className="order-footer">
                   <span>Placed on {new Date(order.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric'})}</span>
                   <span>Status: <strong style={{color: isCancelled ? '#e53935' : '#333', textTransform: 'capitalize'}}>{currentStatus}</strong></span>
                </div>

              </div>
            );
          })}
        </div>
      </div>

      {/* Review Modal */}
      {reviewModal.show && (
        <div className="review-modal-overlay">
          <div className="review-modal">
            <h3>Rate your purchase</h3>
            <p className="modal-product-name">{reviewModal.productName}</p>
            <form onSubmit={handleReviewSubmit}>
              <div className="rating-input">
                <label>Rating:</label>
                <div className="star-rating-input">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <span 
                      key={star} 
                      className={star <= reviewModal.rating ? "star-active" : "star-inactive"}
                      onClick={() => setReviewModal({ ...reviewModal, rating: star })}
                    >
                      ★
                    </span>
                  ))}
                </div>
              </div>
              <div className="comment-input">
                <label>Comment:</label>
                <textarea 
                  required
                  placeholder="Tell us what you loved about this product..."
                  value={reviewModal.comment}
                  onChange={(e) => setReviewModal({ ...reviewModal, comment: e.target.value })}
                ></textarea>
              </div>
              <div className="modal-actions">
                <button type="button" className="cancel-btn" onClick={() => setReviewModal({ ...reviewModal, show: false })}>Cancel</button>
                <button type="submit" className="submit-review-btn">Submit Review</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default TrackOrder;
