import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { toast } from "react-toastify";
import { adminLogin } from "../api/adminApi";
// import { useTheme } from "../context/ThemeContext";
import "../css/auth.css";

const AdminLogin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  // const { theme } = useTheme();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await adminLogin({ email, password });
      localStorage.setItem("adminToken", data.token);
      toast.success("Logged in Successfully!");
      navigate("/admin/dashboard");
    } catch (error) {
      const errorMessage = error.response?.data?.message || "Invalid Credentials";
      toast.error(errorMessage);

      if (errorMessage === "No admin found. Please register.") {
        setTimeout(() => navigate("/admin/register"), 2000);
      }
    }
  };

  return (
    <div className={`auth-container`}>
      <div className="auth-background"></div>
      <div className="auth-form-container">
        <div className="auth-card">
          <h2 className="auth-title">Admin Login</h2>
          <form onSubmit={handleSubmit} className="auth-form">
            <div className="form-group">
              <label htmlFor="email" className="form-label">Email</label>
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
              <label htmlFor="password" className="form-label">Password</label>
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
              Login
            </button>
          </form>
          <div className="auth-toggle">
            Don't have an account? <Link to="/admin/register">Register</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;