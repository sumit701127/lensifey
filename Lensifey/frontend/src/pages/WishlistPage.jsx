import React, { useEffect, useState } from "react";
import axios from "axios";
import ProductCard from "../components/ProductCard";
import { Link } from "react-router-dom";
import { Heart } from "lucide-react";
import { toast } from "react-toastify";

const WishlistPage = () => {
  const [wishlist, setWishlist] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchWishlist();
  }, []);

  const fetchWishlist = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        setLoading(false);
        return;
      }
      const res = await axios.get("http://localhost:5000/api/v1/wishlist", {
        headers: { Authorization: `Bearer ${token}` }
      });
      setWishlist(res.data.products || []);
    } catch (err) {
      console.error("Error fetching wishlist:", err);
      toast.error("Failed to load wishlist");
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="section-loader"><div className="spinner"></div></div>;

  if (wishlist.length === 0) {
    return (
      <div className="wishlist-empty-container" style={{ textAlign: 'center', padding: '100px 20px' }}>
        <Heart size={80} color="#ccc" style={{ marginBottom: '20px' }} />
        <h2>Your wishlist is empty</h2>
        <p>Save your favorite eyewear to view them later!</p>
        <Link to="/products" className="view-details-btn" style={{ display: 'inline-block', marginTop: '20px', padding: '12px 30px', textDecoration: 'none' }}>
          Explore Products
        </Link>
      </div>
    );
  }

  return (
    <div className="wishlist-page" style={{ padding: '40px 5%' }}>
      <h1 style={{ marginBottom: '30px', fontWeight: '800', fontSize: '2.5rem' }}>Your Wishlist</h1>
      <div className="product-grid">
        {wishlist.map((item) => (
          <ProductCard key={item._id} product={item} />
        ))}
      </div>
    </div>
  );
};

export default WishlistPage;
