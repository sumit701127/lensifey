import React from "react";
import { useNavigate } from "react-router-dom";
import Slider from "../components/Slider";
import "../styles/Home.css";
import axios from "axios";
import Products from "./Productsfront";
import ProductCard from "../components/ProductCard";
import Marquee from "react-fast-marquee";

const Home = ({ onAddToCart }) => {
  const navigate = useNavigate();
  const [featuredProducts, setFeaturedProducts] = React.useState([]);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/v1/products/featured");
        setFeaturedProducts(res.data);
      } catch (err) {
        console.error("Error fetching featured products:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchFeatured();
    window.scrollTo(0, 0);
  }, []);

  const handleReadMore = () => {
    navigate("/about");
    window.scrollTo(0, 0);
  };

  return (
    <div>
      <Slider />

      {/* Marquee */}
      <Marquee
        gradient={false}
        speed={35}
        pauseOnHover={true}
        className="luxury-marquee"
      >
        <div className="marquee-inner">
          <span className="marquee-text">Lensifey</span>
          <span className="marquee-divider">•</span>
          <span className="marquee-text">Premium Eyewear</span>
          <span className="marquee-divider">•</span>
          <span className="marquee-text">Clear Vision</span>
          <span className="marquee-divider">•</span>
          <span className="marquee-text">Modern Designs</span>
          <span className="marquee-divider">•</span>
        </div>
      </Marquee>

      {/* Featured Products Section */}
      <section className="featured-section">
        <div className="section-header-centered">
          <span className="section-subtitle-top">Curated Selection</span>
          <h2 className="section-main-title">Featured Collection</h2>
          <div className="title-underline"></div>
        </div>

        {loading ? (
          <div className="section-loader">
            <div className="spinner"></div>
            <p>Loading featured styles...</p>
          </div>
        ) : featuredProducts.length > 0 ? (
          <div className="featured-grid">
            {featuredProducts.slice(0, 4).map(product => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        ) : (
          <p className="no-featured">New featured items coming soon!</p>
        )}
        
        <div className="section-footer">
          <button className="view-all-btn" onClick={() => navigate("/products")}>
            View All Eyewear
          </button>
        </div>
      </section>

      {/* Main Products (Full Filterable) */}
      <div className="home-main-products">
        <div className="section-header-centered">
          <h2 className="section-main-title">Explore Our Galaxy</h2>
        </div>
        <Products onAddToCart={onAddToCart} showLimited />
      </div>

      {/* About Lensifey Section */}
      <div className="heritage-section">
        <div className="heritage-container">
          <div className="heritage-content">
            <div className="section-header">
              <h3 className="heritage-title">About Lensifey Eyewear</h3>
              <div className="divider-line"></div>
            </div>

            {/* Vision Section */}
            <div className="history-section">
              <h4 className="section-subtitle">
                <span className="icon">👓</span>
                Clear Vision Meets Modern Style
              </h4>

              <p className="heritage-text">
                Lensifey is designed to bring together modern fashion and
                advanced vision technology. Our platform offers a wide
                collection of eyeglasses, sunglasses, and contact lenses crafted
                to provide both comfort and crystal-clear vision.
              </p>

              <p className="heritage-text">
                Whether you are looking for everyday prescription glasses or
                stylish sunglasses, Lensifey helps you discover eyewear that
                fits your personality and lifestyle.
              </p>
            </div>

            {/* Features */}
            <div className="culture-section">
              <h4 className="section-subtitle">
                <span className="icon">✨</span>
                Why Choose Lensifey
              </h4>

              <ul className="cultural-points">
                <li>
                  <span className="highlight">Premium Frames:</span> Lightweight
                  and durable frames designed for daily comfort.
                </li>

                <li>
                  <span className="highlight">UV Protection:</span> Sunglasses
                  that protect your eyes from harmful UV rays.
                </li>

                <li>
                  <span className="highlight">Blue Light Filters:</span>{" "}
                  Computer glasses to reduce digital eye strain.
                </li>

                <li>
                  <span className="highlight">Modern Designs:</span> Trendy
                  eyewear inspired by global fashion.
                </li>

                <li>
                  <span className="highlight">Affordable Prices:</span> Premium
                  eyewear available at competitive prices.
                </li>
              </ul>
            </div>

            <button className="heritage-btn" onClick={handleReadMore}>
              Learn More About Lensifey
              <span className="arrow-icon">→</span>
            </button>
          </div>
          {/* Store Location */}
          <div className="map-section">
            <div className="map-container">
              <h3 className="map-title">Visit Our Store</h3>

              <p className="map-subtitle">Lensifey Eyewear – Silchar, Assam</p>

              <iframe
                title="Lensifey Silchar Location"
                src="https://www.google.com/maps?q=Silchar,Assam&output=embed"
                width="100%"
                height="400"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
