import { Order } from "../models/Order.js";
import { Product } from "../models/Product.js";
import Admin from "../models/Admin.js";
import Razorpay from "razorpay";
import crypto from "crypto";

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

// CREATE RAZORPAY ORDER
export const createRazorpayOrder = async (req, res) => {
  try {
    const { amount } = req.body;

    const options = {
      amount: amount * 100, // INR → paise
      currency: "INR",
      receipt: `receipt_${Date.now()}`,
    };

    const order = await razorpay.orders.create(options);
    res.json(order);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Razorpay order failed" });
  }
};

// VERIFY PAYMENT
export const verifyRazorpayPayment = (req, res) => {
  const { razorpay_order_id, razorpay_payment_id, razorpay_signature } =
    req.body;

  const sign = razorpay_order_id + "|" + razorpay_payment_id;

  const expectedSign = crypto
    .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
    .update(sign)
    .digest("hex");

  if (razorpay_signature === expectedSign) {
    return res.json({ success: true });
  } else {
    return res.status(400).json({ success: false });
  }
};

// Function to update order status
export const updateOrderStatus = async (req, res) => {
  const { orderId } = req.params;
  const { status } = req.body;
  console.log(`Attempting to update order ${orderId} to status: ${status}`);

  try {
    const order = await Order.findById(orderId);
    if (!order) {
      console.log("Order not found");
      return res.status(404).json({ error: "Order not found" });
    }

    console.log(`Current order status: ${order.status}`);
    const validTransitions = {
      pending: ['processing', 'cancelled'],
      processing: ['shipped', 'cancelled'],
      shipped: ['delivered'],
      delivered: [],
      cancelled: []
    };

    if (!validTransitions[order.status]?.includes(status)) {
      console.log(`Invalid transition from ${order.status} to ${status}`);
      return res.status(400).json({
        error: `Invalid status transition from ${order.status} to ${status}`
      });
    }

    order.status = status;
    order.updatedBy = req.user?._id || req.admin?._id;
    console.log(`Updating updatedBy to: ${order.updatedBy}`);
    
    await order.save();
    console.log("Order saved successfully");

    const populatedOrder = await Order.findById(orderId).populate("updatedBy", "name");
    res.json(populatedOrder);
  } catch (err) {
    console.error("Update Status Error Detail:", err);
    res.status(500).json({ 
      error: "Failed to update status", 
      details: err.message
    });
  }
};

// Function to cancel an order
export const cancelOrder = async (req, res) => {
  const { orderId } = req.params;

  try {
    const order = await Order.findById(orderId);
    if (!order) return res.status(404).json({ error: "Order not found" });

    order.status = "cancelled";
    await order.save();

    res.json(order);
  } catch (err) {
    res.status(500).json({ error: "Failed to cancel order" });
  }
};

// Function to get an order by ID for tracking
export const getOrderById = async (req, res) => {
  const { orderId } = req.params;

  try {
    const order = await Order.findById(orderId).populate("user", "name email");
    if (!order) return res.status(404).json({ error: "Order not found" });

    res.json(order);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch order" });
  }
};

// Get all orders (admin access)
export const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find().populate("user", "name email");
    res.json(orders);
  } catch (error) {
    console.error("Error fetching all orders:", error);
    res.status(500).json({ message: "Failed to fetch orders" });
  }
};

export const getUserOrders = async (req, res) => {
  try {
    const userId = req.user?._id;
    if (!userId) return res.json([]);
    const orders = await Order.find({ user: userId });
    res.json(orders);
  } catch (error) {
    console.error("Error fetching user orders:", error);
    res.status(500).json({ message: "Server error while fetching orders" });
  }
};

export const getUserOrderCount = async (req, res) => {
  try {
    const userId = req.user?._id;
    if (!userId) return res.json({ count: 0 });

    const count = await Order.countDocuments({ 
      user: userId, 
      status: { $ne: "cancelled" } 
    });
    res.json({ count });
  } catch (error) {
    res.status(500).json({ message: "Error fetching order count" });
  }
};

// CREATE NEW ORDER
export const createOrder = async (req, res) => {
  try {
    const { 
      user, 
      products, 
      totalPrice, 
      address, 
      paymentMethod, 
      guestDetails 
    } = req.body;

    // Build order data
    const orderData = {
      products,
      totalPrice,
      address,
      paymentMethod,
      guestDetails
    };

    // If user is provided, attach it
    if (user) {
      orderData.user = typeof user === 'object' ? user._id : user;
    }

    const newOrder = new Order(orderData);
    const savedOrder = await newOrder.save();
    
    console.log("New order created successfully:", savedOrder._id);
    res.status(201).json(savedOrder);
  } catch (error) {
    console.error("Order Creation Error:", error);
    res.status(500).json({ 
      message: "Failed to create order", 
      error: error.message 
    });
  }
};