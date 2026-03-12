// AdminDashboard.jsx
import React, { useState, useEffect } from "react";
import AdminNavbar from "../components/AdminNavbar";
import AdminSidebar from "../components/AdminSidebar";
import DashboardStats from "../components/DashboardStats";
import { FiShoppingCart, FiPackage, FiUsers } from "react-icons/fi";
import { getDashboardStats } from "../api/adminApi";
import "../css/admin.css";

const AdminDashboard = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [stats, setStats] = useState({
    totalOrders: 0,
    totalProducts: 0,
    totalAdmins: 0,
  });

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const { data } = await getDashboardStats();
        setStats({
          totalOrders: data.totalOrders ?? 0,
          totalProducts: data.totalProducts ?? 0,
          totalAdmins: data.totalAdmins ?? 0,
        });
      } catch (error) {
        console.error("Error fetching dashboard stats:", error);
      }
    };
    fetchStats();
  }, []);

  return (
    <div className="admin-layout">
      <AdminNavbar toggleSidebar={toggleSidebar} />
      <AdminSidebar isOpen={sidebarOpen} toggleSidebar={toggleSidebar} />

      <main className="admin-content">
        <div className="content-header">
          <h1>Dashboard Overview</h1>
          <div className="breadcrumb">Home / Dashboard</div>
        </div>

        <div className="stats-grid">
          <DashboardStats
            title="Total Orders"
            value={stats.totalOrders}
            icon={<FiShoppingCart />}
            color="var(--secondary)"
          />
          <DashboardStats
            title="Total Products"
            value={stats.totalProducts}
            icon={<FiPackage />}
            color="var(--accent)"
          />
          <DashboardStats
            title="Total Admins"
            value={stats.totalAdmins}
            icon={<FiUsers />}
            color="var(--success)"
          />
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;
