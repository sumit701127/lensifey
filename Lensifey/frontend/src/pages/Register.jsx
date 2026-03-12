import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { toast } from "react-toastify";
import axios from "axios";
import "../styles/Login.css"; // Make sure this path is correct

const Register = () => {
  window.scrollTo(0, 0);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  // Prevent numbers from being entered into the name field
  const handleNameKeyPress = (e) => {
    const regex = /^[A-Za-z\s]$/;
    if (!regex.test(e.key)) {
      e.preventDefault();
    }
  };

  const validateForm = () => {
    const nameRegex = /^[A-Za-z\s]+$/;

    if (!formData.name || !formData.email || !formData.password) {
      toast.error("Please fill all fields");
      return false;
    }

    if (!nameRegex.test(formData.name)) {
      toast.error("Name should contain only letters and spaces");
      return false;
    }

    if (formData.password.length < 6) {
      toast.error("Password must be at least 6 characters long");
      return false;
    }

    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    try {
      const res = await axios.post(
        "http://localhost:5000/api/v1/register",
        formData
      );

      if (res.data && res.data._id) {
        toast.success("🎉 Registration successful! You can now login.");
        navigate("/login");
      } else {
        toast.error("Registration failed - unexpected response");
      }
    } catch (err) {
      console.error("Registration error:", err);
      const errorMessage =
        err.response?.data?.message ||
        err.response?.data?.error ||
        "Registration failed. Please try again.";
      toast.error(errorMessage);
    }
  };

  return (
    <div className="auth-form">
      <h2>Register</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={formData.name}
          onChange={handleChange}
          onKeyPress={handleNameKeyPress}
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Email Address"
          value={formData.email}
          onChange={handleChange}
          required
        />
        <input
          type="password"
          name="password"
          placeholder="Create Password (min 6 chars)"
          value={formData.password}
          onChange={handleChange}
          required
        />
        <button type="submit">Register</button>
      </form>
      <p style={{ textAlign: "center", marginTop: "10px" }}>
        Already have an account? <Link to="/login">Login</Link>
      </p>
    </div>
  );
};

export default Register;
