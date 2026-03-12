import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { ArrowLeft, Heart } from "lucide-react";
import "../styles/ProductDetail.css";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const ProductDetail = ({ onAddToCart }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [isWishlisted, setIsWishlisted] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    const fetchFullDetails = async () => {
      try {
        const [prodRes, reviewsRes] = await Promise.all([
          axios.get(`http://localhost:5000/api/v1/products/${id}`),
          axios.get(`http://localhost:5000/api/v1/reviews/product/${id}`)
        ]);
        setProduct(prodRes.data);
        setReviews(reviewsRes.data);

        // Check wishlist
        const token = localStorage.getItem("token");
        if (token) {
          try {
            const wishRes = await axios.get("http://localhost:5000/api/v1/wishlist", {
              headers: { Authorization: `Bearer ${token}` }
            });
            const isInWishlist = wishRes.data.products?.some(p => p._id === id);
            setIsWishlisted(isInWishlist);
          } catch (e) {
            console.error("Wishlist check error:", e);
          }
        }
      } catch (err) {
        setError("Product not found.");
      } finally {
        setLoading(false);
      }
    };
    fetchFullDetails();
  }, [id]);

  const handleWishlistToggle = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        toast.error("Please login to add to wishlist");
        return;
      }

      if (isWishlisted) {
        await axios.delete(`http://localhost:5000/api/v1/wishlist/remove/${id}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        toast.info("Removed from wishlist");
      } else {
        await axios.post(`http://localhost:5000/api/v1/wishlist/add`, { productId: id }, {
          headers: { Authorization: `Bearer ${token}` }
        });
        toast.success("Added to wishlist! ❤️");
      }
      setIsWishlisted(!isWishlisted);
    } catch (err) {
      if (err.response?.status === 400) {
        toast.info(err.response.data.message);
        setIsWishlisted(true);
      } else {
        toast.error("Error updating wishlist");
      }
    }
  };

  const handleAdd = () => {
    if (onAddToCart && product) {
      onAddToCart(product);
    }
  };

  if (loading) return (
    <div className="section-loader">
      <div className="spinner"></div>
      <p>Loading premium details...</p>
    </div>
  );
  if (error || !product) return <div className="error-message">{error}</div>;

  return (
    <div className="product-detail-container">
      <div className="back-btn" onClick={() => navigate(-1)}>
        <ArrowLeft size={18} /> BACK TO COLLECTION
      </div>

      <div className="product-detail-grid">
        <div className="product-detail-image">
          <img src={product.image} alt={product.name} />
          <button 
            className={`detail-wishlist-btn ${isWishlisted ? 'active' : ''}`}
            onClick={handleWishlistToggle}
          >
            <Heart fill={isWishlisted ? "#ff4757" : "none"} color={isWishlisted ? "#ff4757" : "#333"} />
          </button>
        </div>

        <div className="product-detail-info">
          <h2>{product.name}</h2>
          
          <div className="rating-summary">
            <div className="stars">
              {"★".repeat(Math.round(product.rating || 0))}
              {"☆".repeat(5 - Math.round(product.rating || 0))}
            </div>
            <span className="review-count">{reviews.length} Verified Reviews</span>
          </div>

          <div className="price-stock-row">
            <p className="detail-price">₹{product.price.toLocaleString()}</p>
            <p className={`product-stock-status ${product.quantity > 0 ? "in-stock" : "out-of-stock"}`}>
              {product.quantity > 0 ? "✓ IN STOCK" : "✖ OUT OF STOCK"}
            </p>
          </div>

          <div className="detail-actions">
            <button 
              className="add-to-cart-btn" 
              onClick={handleAdd}
              disabled={product.quantity === 0}
            >
              {product.quantity === 0 ? "OUT OF STOCK" : "ADD TO CART"}
            </button>
          </div>

          <div className="trust-badges">
            <div className="badge-item">
              <i>🚚</i>
              <span>Free Delivery</span>
            </div>
            <div className="badge-item">
              <i>🛡️</i>
              <span>1 Year Warranty</span>
            </div>
            <div className="badge-item">
              <i>💳</i>
              <span>Secure Payment</span>
            </div>
          </div>

          <div className="tabs-container">
             <div className="tab-header">PRODUCT STORY</div>
             <div className="product-description">
               <p>{product.description || "Every Lensifey product is crafted with precision and passion, ensuring you receive only the finest quality eyewear."}</p>
             </div>

             <div className="tab-header">SPECIFICATIONS</div>
             <div className="product-specs-grid">
               <div className="spec-item">
                 <span className="spec-label">Frame Shape</span>
                 <span className="spec-value">{product.frameShape || "Classic"}</span>
               </div>
               <div className="spec-item">
                 <span className="spec-label">Material</span>
                 <span className="spec-value">{product.material || "Premium Acetate"}</span>
               </div>
               <div className="spec-item">
                 <span className="spec-label">Primary Color</span>
                 <span className="spec-value">{product.color || "Multi"}</span>
               </div>
               <div className="spec-item">
                 <span className="spec-label">Eyewear Type</span>
                 <span className="spec-value" style={{textTransform: 'capitalize'}}>{product.category}</span>
               </div>
             </div>
          </div>
        </div>
      </div>

      {/* Reviews Section */}
      <section className="reviews-section">
        <div className="reviews-header">
           <h3>Customer Reviews ({reviews.length})</h3>
           <div className="stars-large">
              {"★".repeat(Math.round(product.rating || 0))}
              <span style={{fontSize: '1rem', color: '#666', marginLeft: '10px'}}>
                {product.rating ? product.rating.toFixed(1) : "0"} / 5.0
              </span>
           </div>
        </div>

        {reviews.length > 0 ? (
          <div className="reviews-list">
            {reviews.map((review) => (
              <div key={review._id} className="review-item">
                <div className="review-user-info">
                  <span className="reviewer-name">{review.user?.name}</span>
                  <span className="review-date">{new Date(review.createdAt).toLocaleDateString()}</span>
                </div>
                <div className="review-rating">
                  {"★".repeat(review.rating)}
                  {"☆".repeat(5 - review.rating)}
                </div>
                <p className="review-comment">{review.comment}</p>
              </div>
            ))}
          </div>
        ) : (
          <div className="review-empty">
            <p>No reviews yet. Be the first to share your thoughts after your purchase!</p>
          </div>
        )}
      </section>
    </div>
  );
};

export default ProductDetail;
