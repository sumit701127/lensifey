import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { toast } from "react-toastify";
import { adminRegister } from "../api/adminApi";
// import { useTheme } from "../context/ThemeContext";
import "../css/auth.css";

const AdminRegister = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  // const { theme } = useTheme();

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      await adminRegister({ name, email, password, role: "admin" });
      toast.success("Admin registered successfully!");
      setName("");
      setEmail("");
      setPassword("");
      navigate("/admin/login");
    } catch (error) {
      console.error("Registration error:", error);
      toast.error(error.response?.data?.message || "Registration failed");
    }
  };

  return (
    <div className={`auth-container `}>
      <div className="auth-background"></div>
      <div className="auth-form-container">
        <div className="auth-card">
          <h2 className="auth-title">Register Admin</h2>
          <form onSubmit={handleRegister} className="auth-form">
            <div className="form-group">
              <label htmlFor="name" className="form-label">Admin Name</label>
              <input
                type="text"
                id="name"
                className="input-field"
                placeholder="Enter your Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="email" className="form-label">Admin Email</label>
              <input
                type="email"
                id="email"
                className="input-field"
                placeholder="Enter your Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="password" className="form-label">Admin Password</label>
              <input
                type="password"
                id="password"
                className="input-field"
                placeholder="Enter Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            <button type="submit" className="btn-primary">
              Register Admin
            </button>
          </form>
          <div className="auth-toggle">
            Already have an account? <Link to="/admin/login">Login</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminRegister;