import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FaHome,
  FaBoxOpen,
  FaInfoCircle,
  FaShoppingCart,
  FaUserCircle,
  FaChevronDown,
  FaSignOutAlt,
  FaMapMarkedAlt,
  FaSearch,
  FaHeart,
} from "react-icons/fa";
import "../styles/Navbar.css";
import { toast } from "react-toastify";

const Navbar = ({ cartCount, user, setAuthUser }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showDropdown, setShowDropdown] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  const toggleMenu = () => setMenuOpen(!menuOpen);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setAuthUser(null);
    toast.success("Logged out successfully");
    navigate("/");
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  return (
    <header className="luxury-navbar">
      <div className="navbar-container">
        {/* Top Bar with Contact Info */}
        <div className="navbar-top-bar">
          <div className="contact-info">
            <span>✉️ contact@lensifey.com</span>
            <span>📞 +91 00065 43210</span>
          </div>
          <div className="social-links">
            <a href="#" aria-label="Instagram">
              📸
            </a>
            <a href="#" aria-label="Facebook">
              👍
            </a>
            <a href="#" aria-label="Pinterest">
              📌
            </a>
          </div>
        </div>

        {/* Main Navigation */}
        <div className="navbar-main">
          <h1 className="navbar-logo">
            <Link to="/">
              Lensifey
            </Link>
          </h1>

          {/* Search Bar */}
          <form className="search-form" onSubmit={handleSearch}>
            <input
              type="text"
              placeholder="Search Eyewears..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-input"
            />
            <button type="submit" className="search-button">
              <FaSearch />
            </button>
          </form>

          <button
            className={`hamburger ${menuOpen ? "open" : ""}`}
            onClick={toggleMenu}
            aria-label="Toggle Menu"
          >
            <span className="bar"></span>
            <span className="bar"></span>
            <span className="bar"></span>
          </button>
        </div>

        {/* Navigation Links */}
        <nav className={`nav-links ${menuOpen ? "active" : ""}`}>
          <ul>
            <li>
              <Link to="/" onClick={toggleMenu} className="nav-link">
                <FaHome className="nav-icon" />
                <span>Home</span>
              </Link>
            </li>

            <li>
              <Link to="/products" onClick={toggleMenu} className="nav-link">
                <FaBoxOpen className="nav-icon" />
                <span>Products</span>
              </Link>
            </li>

            <li
              className="dropdown"
              onMouseEnter={() => setShowDropdown("products")}
              onMouseLeave={() => setShowDropdown(null)}
            >
              {/* <div className="dropdown-toggle nav-link">
                <FaBoxOpen className="nav-icon" />
                <span>Collections</span>
                <FaChevronDown className="chevron" />
              </div>
              {showDropdown === "products" && (
                <ul className="dropdown-menu">
                  <li>
                    <Link to="/products/silk-shawls" onClick={toggleMenu}>
                      <span className="collection-name">Silk Elegance</span>
                      <span className="collection-desc">
                        Luxurious handwoven silk
                      </span>
                    </Link>
                  </li>
                  <li>
                    <Link to="/products/wool-shawls" onClick={toggleMenu}>
                      <span className="collection-name">Wool Comfort</span>
                      <span className="collection-desc">
                        Traditional warmth
                      </span>
                    </Link>
                  </li>
                  <li>
                    <Link to="/products/cotton-shawls" onClick={toggleMenu}>
                      <span className="collection-name">Cotton Breeze</span>
                      <span className="collection-desc">
                        Lightweight & breathable
                      </span>
                    </Link>
                  </li>
                  <li>
                    <Link to="/products/tribal-shawls" onClick={toggleMenu}>
                      <span className="collection-name">Tribal Heritage</span>
                      <span className="collection-desc">
                        Artisanal patterns
                      </span>
                    </Link>
                  </li>
                </ul> */}
              {/* )} */}
            </li>

            {user ? (
              <li>
                <Link to="/track-order" onClick={toggleMenu} className="nav-link">
                  <FaMapMarkedAlt className="nav-icon" />
                  <span>Track Order</span>
                </Link>
              </li>
            ) : (
              <li>
                <Link to="/about" onClick={toggleMenu} className="nav-link">
                  <FaInfoCircle className="nav-icon" />
                  <span>Our Story</span>
                </Link>
              </li>
            )}

            <li className="wishlist-link">
              <Link to="/wishlist" onClick={toggleMenu} className="nav-link" title="Wishlist">
                <FaHeart className="nav-icon" />
                <span>Wishlist</span>
              </Link>
            </li>

            <li className="cart-link">
              <Link to="/cart" onClick={toggleMenu} className="nav-link">
                <div className="cart-icon-container">
                  <FaShoppingCart className="nav-icon" />
                  {cartCount > 0 && (
                    <span className="cart-count">{cartCount}</span>
                  )}
                </div>
                <span>Cart</span>
              </Link>
            </li>

            <li
              className="dropdown account-dropdown"
              onMouseEnter={() => setShowDropdown("account")}
              onMouseLeave={() => setShowDropdown(null)}
            >
              <div className="dropdown-toggle nav-link">
                <FaUserCircle className="nav-icon" />
                <span>{user ? user.name.split(" ")[0] : "Account"}</span>
                <FaChevronDown className="chevron" />
              </div>
              {showDropdown === "account" && (
                <ul className="dropdown-menu">
                  {user ? (
                    <>
                      <li>
                        <Link to="/profile" onClick={toggleMenu}>
                          <span className="dropdown-icon">👤</span>
                          My Profile
                        </Link>
                      </li>
                      {/* <li>
                        <Link to="/track-order" onClick={toggleMenu}>
                          <span className="dropdown-icon">📦</span>
                          My Orders
                        </Link>
                      </li> */}
                      <li>
                        <button onClick={handleLogout} className="logout-btn">
                          <span className="dropdown-icon">🚪</span>
                          Sign Out
                        </button>
                      </li>
                    </>
                  ) : (
                    <>
                      <li>
                        <Link to="/login" onClick={toggleMenu}>
                          <span className="dropdown-icon">🔑</span>
                          Sign In
                        </Link>
                      </li>
                      <li>
                        <Link to="/register" onClick={toggleMenu}>
                          <span className="dropdown-icon">✍️</span>
                          Create Account
                        </Link>
                      </li>
                    </>
                  )}
                </ul>
              )}
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
