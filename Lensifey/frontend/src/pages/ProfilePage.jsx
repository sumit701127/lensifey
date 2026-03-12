import React, { useState, useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import axios from "axios";
import { 
  User, Mail, Lock, Edit2, Save, LogOut, ShoppingBag, 
  Heart, MapPin, Clock, Eye, EyeOff, ChevronRight, 
  Camera, ShieldCheck, CreditCard, X
} from "lucide-react";
import "../styles/Profile.css";

const ProfilePage = ({ user, setAuthUser }) => {
  const navigate = useNavigate();
  
  // --- States ---
  const [activeTab, setActiveTab] = useState("profile");
  const [isEditing, setIsEditing] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  
  // Form States
  const [formData, setFormData] = useState({
    name: user?.name || "",
    email: user?.email || "",
    phone: user?.phone || "",
    address: user?.address || "",
    password: "",
    confirmPassword: ""
  });

  const [avatar, setAvatar] = useState(user?.avatar || "https://ui-avatars.com/api/?name=" + (user?.name || "User"));
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState({ profile: false, data: true });

  // --- Logic ---
  
  // Calculate Profile Completion
  const completionPercentage = useMemo(() => {
    const fields = [user?.name, user?.email, user?.phone, user?.avatar];
    const filled = fields.filter(Boolean).length;
    return (filled / fields.length) * 100;
  }, [user]);

  useEffect(() => {
    if (!user) {
      navigate("/login");
    } else {
      loadDashboardData();
    }
  }, [user]);

  const loadDashboardData = async () => {
    setLoading(prev => ({ ...prev, data: true }));
    try {
      const token = localStorage.getItem("token") || JSON.parse(localStorage.getItem("user"))?.token;
      const res = await axios.get("http://localhost:5000/api/v1/orders/user", {
        headers: { Authorization: `Bearer ${token}` }
      });
      setOrders(res.data);
    } catch (err) {
      toast.error("Failed to sync account data");
    } finally {
      setLoading(prev => ({ ...prev, data: false }));
    }
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    if (formData.password && formData.password !== formData.confirmPassword) {
      return toast.error("Passwords do not match");
    }

    setLoading(prev => ({ ...prev, profile: true }));
    try {
      const token = localStorage.getItem("token") || JSON.parse(localStorage.getItem("user"))?.token;
      const res = await axios.put(
        "http://localhost:5000/api/v1/profile",
        formData,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      const { token: newToken, ...updatedUser } = res.data;
      if (newToken) localStorage.setItem("token", newToken);
      localStorage.setItem("user", JSON.stringify(updatedUser));
      setAuthUser(updatedUser);
      setIsEditing(false);
      toast.success("Security profile updated");
    } catch (err) {
      toast.error(err.response?.data?.message || "Update failed");
    } finally {
      setLoading(prev => ({ ...prev, profile: false }));
    }
  };

  const handleLogout = () => {
    toast.info("Signing out...");
    localStorage.removeItem("user");
    setAuthUser(null);
    navigate("/");
  };

  return (
    <div className="profile-dashboard">
      <div className="dashboard-grid">
        
        {/* --- LEFT SIDEBAR --- */}
        <aside className="dashboard-sidebar">
          <div className="profile-card-primary">
            <div className="avatar-container">
              <img src={avatar} alt="Profile" className="main-avatar" />
              <label className="avatar-edit-badge">
                <Camera size={14} />
                <input type="file" hidden onChange={(e) => {/* Handle upload */}} />
              </label>
            </div>
            <div className="user-meta">
              <h2>{user?.name}</h2>
              <span className="member-badge">Gold Member</span>
            </div>
            
            <div className="profile-completion">
              <div className="completion-text">
                <span>Profile Strength</span>
                <span>{completionPercentage}%</span>
              </div>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: `${completionPercentage}%` }}></div>
              </div>
            </div>
          </div>

          <nav className="dashboard-nav">
            <NavItem icon={<User />} label="Personal Info" active={activeTab === 'profile'} onClick={() => setActiveTab('profile')} />
            <NavItem icon={<ShoppingBag />} label="Order History" active={activeTab === 'orders'} onClick={() => setActiveTab('orders')} count={orders.length} />
            <NavItem icon={<Heart />} label="Wishlist" active={activeTab === 'wishlist'} onClick={() => setActiveTab('wishlist')} />
            <NavItem icon={<MapPin />} label="Addresses" active={activeTab === 'addresses'} onClick={() => setActiveTab('addresses')} />
            <div className="nav-divider"></div>
            <button className="nav-link logout-link" onClick={handleLogout}>
              <LogOut size={18} />
              <span>Sign Out</span>
            </button>
          </nav>
        </aside>

        {/* --- MAIN CONTENT --- */}
        <main className="dashboard-main">
          {activeTab === 'profile' && (
            <div className="content-section animate-fade-in">
              <div className="section-header">
                <div>
                  <h1>Account Settings</h1>
                  <p>Manage your public profile and security settings.</p>
                </div>
                {!isEditing && (
                  <button className="btn-secondary" onClick={() => setIsEditing(true)}>
                    <Edit2 size={14} /> Edit Profile
                  </button>
                )}
              </div>

                <form onSubmit={handleUpdate} className="settings-form">
                  <div className="form-grid">
                    <InputGroup label="Full Name" name="name" icon={<User />} value={formData.name} onChange={handleInputChange} disabled={!isEditing} />
                    <InputGroup label="Email Address" name="email" icon={<Mail />} value={formData.email} onChange={handleInputChange} disabled={!isEditing} />
                    <InputGroup label="Phone Number" name="phone" icon={<ShieldCheck />} value={formData.phone} onChange={handleInputChange} disabled={!isEditing} />
                    <InputGroup label="Delivery Address" name="address" icon={<MapPin />} value={formData.address} onChange={handleInputChange} disabled={!isEditing} />
                  </div>

                {isEditing && (
                  <div className="password-update-section animate-slide-down">
                    <h3>Update Password</h3>
                    <div className="form-grid">
                      <div className="input-with-icon">
                        <Lock size={18} className="field-icon" />
                        <input 
                          type={showPassword ? "text" : "password"} 
                          placeholder="New Password" 
                          name="password"
                          onChange={handleInputChange} 
                        />
                        <button type="button" onClick={() => setShowPassword(!showPassword)} className="eye-toggle">
                          {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                        </button>
                      </div>
                      <div className="input-with-icon">
                        <Lock size={18} className="field-icon" />
                        <input 
                          type="password" 
                          placeholder="Confirm New Password" 
                          name="confirmPassword"
                          onChange={handleInputChange} 
                        />
                      </div>
                    </div>
                  </div>
                )}

                {isEditing && (
                  <div className="form-actions-fixed">
                    <button type="button" className="btn-ghost" onClick={() => setIsEditing(false)}>Cancel</button>
                    <button type="submit" className="btn-primary" disabled={loading.profile}>
                      {loading.profile ? "Saving..." : <><Save size={16} /> Save Changes</>}
                    </button>
                  </div>
                )}
              </form>
            </div>
          )}

          {activeTab === 'orders' && (
            <div className="content-section animate-fade-in">
               <div className="section-header">
                <h1>Recent Orders</h1>
              </div>
              {loading.data ? <SkeletonLoader /> : <OrderList orders={orders} />}
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

// --- Sub-Components for Cleanliness ---

const NavItem = ({ icon, label, active, onClick, count }) => (
  <button className={`nav-link ${active ? 'active' : ''}`} onClick={onClick}>
    {icon}
    <span>{label}</span>
    {count > 0 && <span className="nav-count">{count}</span>}
    <ChevronRight size={14} className="nav-arrow" />
  </button>
);

const InputGroup = ({ label, icon, ...props }) => (
  <div className="input-group">
    <label>{label}</label>
    <div className="input-with-icon">
      <span className="field-icon">{icon}</span>
      <input {...props} />
    </div>
  </div>
);

const OrderList = ({ orders }) => (
  <div className="orders-container">
    {orders.length === 0 ? (
      <p style={{ color: "gray" }}>No orders found.</p>
    ) : (
      orders.map(order => (
        <div key={order._id} className="order-card-professional">
          <div className="order-card-header">
            <div className="order-id-block">
              <span className="label">Order ID</span>
              <span className="value">#{order._id}</span>
            </div>
            <div className={`status-pill ${order.status ? order.status.toLowerCase() : 'pending'}`}>
              {order.status || 'Pending'}
            </div>
          </div>
          <div className="order-card-body">
             {order.products && order.products.map((item, i) => (
               <div key={i} className="mini-product">
                  {item.product?.images?.[0] ? (
                    <img src={item.product.images[0]} alt={item.product?.name || "Product"} />
                  ) : (
                    <div style={{ width: 50, height: 50, background: '#eee', borderRadius: 4 }}></div>
                  )}
                  <div>
                    <h4>{item.product?.name || item.name || "Product"}</h4>
                    <p>Qty: {item.quantity} • ₹{item.price?.toLocaleString() || 0}</p>
                  </div>
               </div>
             ))}
          </div>
          <div className="order-card-footer">
             <span>Placed on {new Date(order.createdAt).toLocaleDateString()}</span>
             <button className="btn-outline-sm">View Details</button>
          </div>
        </div>
      ))
    )}
  </div>
);

const SkeletonLoader = () => (
  <div className="skeleton-wrapper">
    {[1,2,3].map(i => <div key={i} className="skeleton-card"></div>)}
  </div>
);

export default ProfilePage;