import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import { toast } from 'react-toastify';
import axios from 'axios';
import '../styles/Products.css';

const ProductCard = ({ product }) => {
  const [isWishlisted, setIsWishlisted] = useState(false);

  const toggleWishlist = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      if (isWishlisted) {
        await axios.delete(`http://localhost:5000/api/v1/wishlist/remove/${product._id}`, {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
        });
        toast.info("Removed from wishlist");
      } else {
        await axios.post(`http://localhost:5000/api/v1/wishlist/add`, { productId: product._id }, {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
        });
        toast.success("Added to wishlist! ❤️");
      }
      setIsWishlisted(!isWishlisted);
    } catch (err) {
      if (err.response?.status === 400) {
        toast.info(err.response.data.message);
        setIsWishlisted(true); // Sync state if it was already there
      } else {
        toast.error("Please login to use wishlist");
      }
    }
  };

  return (
    <div className="product-card">
      <div className="product-image-container">
        <button 
          className={`wishlist-btn ${isWishlisted ? 'active' : ''}`} 
          onClick={toggleWishlist}
          title="Add to Wishlist"
        >
          <Heart size={20} fill={isWishlisted ? "#ff4757" : "none"} color={isWishlisted ? "#ff4757" : "#000"} />
        </button>
        <img
          src={product.image || `https://via.placeholder.com/250?text=${product.name}`}
          alt={product.name}
          className="product-image"
        />
      </div>

      <div className="product-info">
        <h3 className="product-name">{product.name}</h3>
        
        {/* Star Rating */}
        <div className="product-rating">
          {[...Array(5)].map((_, i) => (
            <span key={i} className={i < Math.floor(product.rating || 0) ? "star-filled" : "star-empty"}>
              {i < Math.floor(product.rating || 0) ? "★" : "☆"}
            </span>
          ))}
          <span className="rating-value">({product.rating || 0})</span>
        </div>

        <p className="product-price">₹ {product.price.toLocaleString()}</p>

        {/* Display Stock Status */}
        <p className={`product-stock ${product.quantity > 0 ? 'in-stock' : 'out-of-stock'}`}>
          {product.quantity > 0 ? "✓ In Stock" : "✖ Out of Stock"}
        </p>

        <Link to={`/product/${product._id}`}>
          <button className="view-details-btn">View Details</button>
        </Link>
      </div>
    </div>
  );
};

export default ProductCard;
