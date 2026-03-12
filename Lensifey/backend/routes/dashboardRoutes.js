// routes/dashboardRoutes.js
import express from 'express';
import { Order } from '../models/Order.js';
import { Product } from '../models/Product.js';
import Admin from '../models/Admin.js'; // Correct default import

const router = express.Router();

router.get("/dashboard/stats", async (req, res) => {
  try {
    const totalOrders = await Order.countDocuments();
    const totalProducts = await Product.countDocuments();
    const totalAdmins = await Admin.countDocuments({ role: "admin" }); // Adjust query if needed

    console.log("Admin count from DB:", totalAdmins); // for debugging

    res.json({
      totalOrders: totalOrders || 0,
      totalProducts: totalProducts || 0,
      totalAdmins: totalAdmins || 0,
    });
  } catch (error) {
    console.error("Error fetching dashboard stats:", error);
    res.status(500).json({ message: "Failed to fetch dashboard stats" });
  }
});

export default router;
