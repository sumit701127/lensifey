import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import {
  FiLogOut,
  FiMenu,
  FiSearch,
  FiX,
  FiShield
} from "react-icons/fi";

import "../css/adminNav.css";
import "../css/admin.css";
const AdminNavbar = ({ toggleSidebar, isSidebarOpen, onSearch }) => {

  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [adminName, setAdminName] = useState("");

  useEffect(() => {
    const storedAdminName = localStorage.getItem("adminName") || "Administrator";
    setAdminName(storedAdminName);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    localStorage.removeItem("adminName");

    toast.success("Logged out successfully");

    navigate("/admin/login");
  };

  const handleSearch = (e) => {
    e.preventDefault();

    if (searchQuery.trim() && onSearch) {
      onSearch(searchQuery);
    }
  };

  return (
    <header className="admin-navbar">

      {/* LEFT SIDE */}
      <div className="navbar-left">

        <button
          className="menu-toggle"
          onClick={toggleSidebar}
          aria-label="Toggle sidebar"
        >
          {isSidebarOpen ? <FiX size={20}/> : <FiMenu size={20}/>}
        </button>

        <div className="navbar-brand">
          <span className="logo">Lensifey</span>
          <span className="admin-panel">Admin Panel</span>
        </div>

      </div>

      {/* SEARCH BAR */}
      <form className="navbar-center" onSubmit={handleSearch}>
        <div className="search-bar">
          <button type="submit" className="search-submit-btn" style={{ background: 'none', border: 'none', padding: '0 10px', display: 'flex', alignItems: 'center', cursor: 'pointer' }}>
            <FiSearch className="search-icon"/>
          </button>
          <input
            type="text"
            placeholder="Search products, orders, users..."
            value={searchQuery}
            onChange={(e) => {
              const val = e.target.value;
              setSearchQuery(val);
              if (onSearch) onSearch(val);
            }}
          />
          {searchQuery && (
            <button
              type="button"
              className="clear-search"
              onClick={() => {
                setSearchQuery("");
                if (onSearch) onSearch("");
              }}
            >
              <FiX size={16}/>
            </button>
          )}
        </div>
      </form>

      {/* RIGHT SIDE */}
      <div className="navbar-right">

        <div className="admin-profile">

          <div className="avatar">
            {adminName?.charAt(0).toUpperCase()}
          </div>

          {/* <div className="admin-info">
            <span className="admin-name">{adminName}</span>
            <span className="admin-role">
              <FiShield size={12}/> Super Admin
            </span>
          </div> */}

        </div>

        <button
          onClick={handleLogout}
          className="logout-btn"
        >
          <FiLogOut size={18}/>
          Logout
        </button>

      </div>

    </header>
  );
};

export default AdminNavbar;