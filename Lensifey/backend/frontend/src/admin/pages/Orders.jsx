import React, { useEffect, useState } from "react";
import { getAllOrders, updateOrderStatus } from "../api/adminApi";
import AdminNavbar from "../components/AdminNavbar";
import AdminSidebar from "../components/AdminSidebar";
import { FiPackage } from "react-icons/fi";
import { FaRupeeSign } from "react-icons/fa";
import { toast } from "react-toastify";
import "../css/tables.css";

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const { data } = await getAllOrders();
        setOrders(data);
      } catch (error) {
        console.error("Error fetching orders:", error);
        toast.error("Failed to load orders");
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      const { data } = await updateOrderStatus(orderId, newStatus);
      setOrders(
        orders.map((order) =>
          order._id === orderId ? { ...order, status: newStatus, updatedBy: data.updatedBy } : order
        )
      );
      toast.success(`Order status updated to '${newStatus}'`);
    } catch (error) {
      console.error("Error updating order status:", error);
      toast.error("Failed to update order status");
    }
  };

  const filteredOrders = orders.filter(order => 
    order.user?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    order._id.toLowerCase().includes(searchTerm.toLowerCase()) ||
    order.status.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const getDisabledOptions = (currentStatus) => {
    const validTransitions = {
      pending: ["processing", "cancelled"],
      processing: ["shipped", "cancelled"],
      shipped: ["delivered"],
      delivered: [],
      cancelled: []
    };
    const allowed = validTransitions[currentStatus] || [];
    return ["pending", "processing", "shipped", "delivered", "cancelled"].filter(
      (status) => !allowed.includes(status) && status !== currentStatus
    );
  };

  if (loading) {
    return (
      <div className="admin-layout">
        <AdminNavbar onSearch={setSearchTerm} />
        <AdminSidebar />
        <main className="admin-content">
          <h1>Order Management</h1>
          <div className="loading-spinner">Loading...</div>
        </main>
      </div>
    );
  }

  return (
    <div className="admin-layout">
      <AdminNavbar onSearch={setSearchTerm} />
      <AdminSidebar />
      <main className="admin-content">
        <h1>Order Management</h1>

        <div className="data-table-container" style={{ overflowX: "auto" }}>
          <table className="data-table" style={{ minWidth: "1000px" }}>
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Date</th>
                <th>Items</th>
                <th>Total</th>
                <th>Status</th>
                <th>Updated By</th>
              </tr>
            </thead>
            <tbody>
              {filteredOrders.length > 0 ? (
                filteredOrders.map((order) => (
                  <tr key={order._id}>
                    <td>#{order._id.slice(-6).toUpperCase()}</td>
                    <td>{order.user?.name || "Guest"}</td>
                    <td>{formatDate(order.createdAt)}</td>
                    <td>
                      <div style={{ display: "flex", flexDirection: "column", gap: "0.25rem" }}>
                        {order.products?.length > 0 ? (
                          order.products.map((item, idx) => (
                            <span
                              key={idx}
                              style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}
                            >
                              <FiPackage size={14} /> {item.name || "Unnamed"} x {item.quantity}
                            </span>
                          ))
                        ) : (
                          <span>No items</span>
                        )}
                      </div>
                    </td>
                    <td>
                      <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                        <FaRupeeSign /> {order.totalPrice?.toFixed(2) || "0.00"}
                      </div>
                    </td>
                    <td>
                      <select
                        value={order.status}
                        onChange={(e) => handleStatusChange(order._id, e.target.value)}
                        className={`status-badge status-${order.status?.toLowerCase()}`}
                        style={{
                          border: "none",
                          outline: "none",
                          cursor: "pointer",
                          appearance: "none",
                          padding: "0.25rem 0.75rem",
                          borderRadius: "12px",
                          fontSize: "0.75rem",
                          fontWeight: "600",
                        }}
                        disabled={order.status === "cancelled" || order.status === "delivered"}
                      >
                        {['pending', 'processing', 'shipped', 'delivered', 'cancelled'].map((status) => (
                          <option
                            key={status}
                            value={status}
                            disabled={getDisabledOptions(order.status).includes(status)}
                          >
                            {status.charAt(0).toUpperCase() + status.slice(1)}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td>{order.updatedBy?.name || "—"}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" className="empty-state">
                    No orders found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
};

export default Orders;
