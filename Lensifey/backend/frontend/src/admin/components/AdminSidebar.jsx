import React, { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  FiHome,
  FiPackage,
  FiShoppingCart,
  FiUsers,
  FiSettings,
  FiHelpCircle,
  FiMenu,
  FiX,
} from "react-icons/fi";

import "../css/adminSide.css";
import "../css/admin.css";
const AdminSidebar = ({ isOpen, toggleSidebar }) => {
  const location = useLocation();

  const handleLinkClick = () => {
    if (window.innerWidth <= 992) {
      toggleSidebar();
    }
  };

 useEffect(() => {

  // Close sidebar when route changes (mobile)
  if (window.innerWidth <= 992 && isOpen) {
    toggleSidebar();
  }

  const handleClickOutside = (event) => {
    const sidebar = document.querySelector(".admin-sidebar");
    const toggleBtn = document.querySelector(".menu-toggle");

    if (
      isOpen &&
      sidebar &&
      !sidebar.contains(event.target) &&
      toggleBtn &&
      !toggleBtn.contains(event.target)
    ) {
      toggleSidebar();
    }
  };

  if (isOpen) {
    document.addEventListener("mousedown", handleClickOutside);
  }

  return () => {
    document.removeEventListener("mousedown", handleClickOutside);
  };

}, [location.pathname, isOpen, toggleSidebar]);

  return (
    <>
      {/* Mobile Toggle */}
      <button className="menu-toggle" onClick={toggleSidebar}>
        {isOpen ? <FiX size={22} /> : <FiMenu size={22} />}
      </button>

      {/* Sidebar */}
      <aside className={`admin-sidebar ${isOpen ? "open" : ""}`}>
        {/* Header */}
        <div className="sidebar-header">
          <div className="brand">
            <span className="brand-logo">L</span>
            <span className="brand-name">Lensifey</span>
          </div>

          <button className="sidebar-close-btn" onClick={toggleSidebar}>
            <FiX size={18} />
          </button>
        </div>

        {/* Navigation */}
        <ul className="sidebar-menu">
          <li
            className={location.pathname === "/admin/dashboard" ? "active" : ""}
          >
            <Link to="/admin/dashboard" onClick={handleLinkClick}>
              <FiHome className="icon" />
              Dashboard
            </Link>
          </li>

          <li
            className={
              location.pathname.includes("/admin/products") ? "active" : ""
            }
          >
            <Link to="/admin/products" onClick={handleLinkClick}>
              <FiPackage className="icon" />
              Eyewear Products
            </Link>
          </li>

          <li
            className={
              location.pathname.includes("/admin/orders") ? "active" : ""
            }
          >
            <Link to="/admin/orders" onClick={handleLinkClick}>
              <FiShoppingCart className="icon" />
              Orders
            </Link>
          </li>

          <li
            className={
              location.pathname.includes("/admin/users") ? "active" : ""
            }
          >
            <Link to="/admin/users" onClick={handleLinkClick}>
              <FiUsers className="icon" />
              Admins
            </Link>
          </li>
        </ul>

        {/* Footer */}
        <div className="sidebar-footer">
          <div className="help-item">
            <FiHelpCircle className="icon" />
            Help Center
          </div>

          <div className="help-item">
            <FiSettings className="icon" />
            Settings
          </div>
        </div>
      </aside>

      {/* Mobile Overlay */}
      {isOpen && <div className="sidebar-overlay" onClick={toggleSidebar} />}
    </>
  );
};

export default AdminSidebar;
