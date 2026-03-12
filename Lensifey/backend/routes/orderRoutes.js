import express from "express";
import { Order } from "../models/Order.js";
import { 
  updateOrderStatus, 
  cancelOrder, 
  getOrderById, 
  createRazorpayOrder, 
  verifyRazorpayPayment, 
  getUserOrderCount,
  getAllOrders,
  createOrder
} from "../controllers/orderController.js";
import { adminAuth } from "../middlewares/adminAuth.js";
import { userAuth } from "../middlewares/userAuth.js";

const router = express.Router();

// --- PUBLIC / RAZORPAY ROUTES ---
router.post("/razorpay/create-order", createRazorpayOrder);
router.post("/razorpay/verify", verifyRazorpayPayment);

// --- USER ROUTES ---
router.get("/user", userAuth, async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id })
      .populate("products.product", "name images price")
      .populate("updatedBy", "name")
      .lean();
    res.json(orders || []);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch orders" });
  }
});

router.get("/order-count", userAuth, getUserOrderCount);

router.get("/track/:orderId", async (req, res) => {
  try {
    const order = await Order.findById(req.params.orderId).populate("user");
    if (!order) return res.status(404).json({ message: "Order not found" });
    res.json(order);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// --- ADMIN ROUTES ---
router.post("/", createOrder);
router.get("/", adminAuth, getAllOrders);
router.patch("/:orderId/status", adminAuth, updateOrderStatus);
router.patch("/:orderId/cancel", adminAuth, cancelOrder);
router.get("/:orderId", adminAuth, getOrderById);

export default router;
