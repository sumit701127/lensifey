// adminApi.js
import axios from "axios";

const API = axios.create({ baseURL: "http://localhost:5000/api/v1" });

// Attach token automatically
API.interceptors.request.use((config) => {
  const adminToken = localStorage.getItem("adminToken");
  if (adminToken) {
    config.headers.Authorization = `Bearer ${adminToken}`;
  }
  return config;
});

// Global error handler
API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("adminToken");
      window.location.href = "/admin/login";
    }
    return Promise.reject(error);
  }
);

// --------------------
// Auth APIs
// --------------------
// Update the API endpoint for fetching all users to fetch admins
export const adminLogin = (data) => API.post("/auth/login", data);
export const adminRegister = (data) => API.post("/auth/register", data);

// Fetch all admins (formerly /auth/users, now /auth/admins)
export const getAllUsers = () => API.get("/auth/admins");

export const updateUserRole = (userId, role) => 
  API.patch(`/auth/users/${userId}/role`, { role });
export const toggleUserStatus = (userId) => 
  API.patch(`/auth/users/${userId}/status`);
export const deleteUser = (userId) => API.delete(`/auth/admins/${userId}`);


// --------------------
// Product APIs
// --------------------
export const getAllProducts = () => API.get("/products");
export const getProductById = (id) => API.get(`/products/${id}`);
export const createProduct = (productData) => API.post("/products", productData);
export const updateProduct = (id, productData) => 
  API.put(`/products/${id}`, productData);
export const deleteProduct = (id) => API.delete(`/products/${id}`);

// --------------------
// Orders APIs
// --------------------
// Orders APIs



export const getOrdersByUser = (userId) => API.get(`/orders/user/${userId}`);
export const trackOrderById = (orderId, guestEmail = "") =>
  API.get(`/orders/${orderId}${guestEmail ? `?guestEmail=${guestEmail}` : ""}`);
export const getAllOrders = () => API.get("/orders");
export const getOrderById = (id) => API.get(`/orders/${id}`);
export const updateOrderStatus = (orderId, status) => {
  return API.patch(`/orders/${orderId}/status`, { status });
};

export const cancelOrder = (orderId) => {
  return axios.put(`/api/v1/orders/${orderId}/cancel`);
};
// --------------------
// Dashboard Stats APIs
// --------------------
export const getDashboardStats = () => API.get("/dashboard/stats");
export const getSalesData = (timeframe) => 
  API.get(`/dashboard/sales?timeframe=${timeframe}`);

// --------------------
// Category APIs
// --------------------
export const getAllCategories = () => API.get("/categories");
export const createCategory = (categoryData) => 
  API.post("/categories", categoryData);
export const updateCategory = (id, categoryData) => 
  API.put(`/categories/${id}`, categoryData);
export const deleteCategory = (id) => API.delete(`/categories/${id}`);

export default API;
