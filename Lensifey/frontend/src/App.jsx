import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import ProfilePage from "./pages/ProfilePage";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Cart from "./components/Cart";
import Home from "./pages/Home";
import Products from "./pages/Productsfront";
import About from "./pages/About";
import ProductDetail from "./pages/ProductDetail";

import Checkout from "./pages/checkout";
import Login from "./pages/Login";
import Register from "./pages/Register";
import "./App.css";
import OrderTracking from "./pages/TrackOrder"; // Adjust path if in a different folder
import SearchPage from "./pages/SearchPage";
import WishlistPage from "./pages/WishlistPage";
const App = () => {
  const [cart, setCart] = useState([]);
  const [authUser, setAuthUser] = useState(null);

  // Load user and cart from localStorage
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setAuthUser(JSON.parse(storedUser));
    }

    const savedCart = localStorage.getItem("cart");
    if (savedCart) {
      setCart(JSON.parse(savedCart));
    }
  }, []);

  // Persist cart changes to localStorage
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const handleAddToCart = (product) => {
    const currentCount = cart.filter((item) => item._id === product._id).length;

    if (currentCount >= 5) {
      toast.warn(`You can only add 5 ${product.name} to your cart`);
      return;
    }

    setCart((prevCart) => [...prevCart, product]);
    toast.success(`${product.name} added to cart! 🎉`);
  };

  const handleRemoveFromCart = (productId) => {
    setCart((prevCart) => {
      const updatedCart = prevCart.filter((item) => item._id !== productId);
      return updatedCart;
    });

    const removedItem = cart.find((item) => item._id === productId);
    if (removedItem) {
      toast.info(`${removedItem.name} removed from cart`);
    }
  };

  const handleUpdateQuantity = (productId, newQuantity) => {
    if (newQuantity > 5) {
      toast.warn(`Maximum 5 items allowed per product`);
      return;
    }

    setCart((prevCart) => {
      const product = prevCart.find((item) => item._id === productId);
      if (!product) return prevCart;

      const otherItems = prevCart.filter((item) => item._id !== productId);

      if (newQuantity <= 0) {
        return otherItems;
      }

      return [...otherItems, ...Array(newQuantity).fill(product)];
    });
  };

  const handlePlaceOrder = (orderId, items) => {
    // console.log("Order placed:", orderId, items);
    toast.success("🎉 Order placed successfully!");
    setCart([]);
    localStorage.removeItem("cart");
  };

  return (
    <Router>
      <ToastContainer
        position="bottom-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
      />
      <div className="app-layout">
        <Navbar
          cartCount={cart.length}
          user={authUser}
          setAuthUser={setAuthUser}
        />
        <main className="main-content">
          <Routes>
            <Route
              path="/login"
              element={<Login setAuthUser={setAuthUser} />}
            />
            <Route path="/register" element={<Register />} />
            <Route path="/" element={<Home onAddToCart={handleAddToCart} />} />
            <Route
              path="/profile"
              element={
                <ProfilePage user={authUser} setAuthUser={setAuthUser} />
              }
            />
            <Route
              path="/products"
              element={<Products onAddToCart={handleAddToCart} />}
            />

            <Route
              path="/cart"
              element={
                <Cart
                  cartItems={cart}
                  onRemoveFromCart={handleRemoveFromCart}
                  onUpdateQuantity={handleUpdateQuantity}
                />
              }
            />
            <Route
              path="/checkout"
              element={
                <Checkout
                  cartItems={cart}
                  onOrderSuccess={(orderId) => {
                    handlePlaceOrder(orderId, cart);
                    setCart([]);
                    localStorage.removeItem("cart");
                  }}
                />
              }
            />
            <Route
              path="/product/:id"
              element={<ProductDetail onAddToCart={handleAddToCart} />}
            />
            <Route path="/about" element={<About />} />
            <Route path="/track-order" element={<OrderTracking />} />
            <Route path="/search" element={<SearchPage />} />
            <Route path="/wishlist" element={<WishlistPage />} />
          </Routes>
        </main>
        <Footer />

      </div>
    </Router>
  );
};

export default App;
