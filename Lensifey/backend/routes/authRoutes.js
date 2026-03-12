import express from "express";
import {
  registerAdmin,
  loginAdmin,
  getAllAdmins,
  deleteAdminById,  // Renamed to reflect admin deletion
} from "../controllers/authController.js";
import { protect, admin } from "../middlewares/authMiddleware.js";

const router = express.Router();

// Auth routes
router.post("/register", registerAdmin);
router.post("/login", loginAdmin);

// Admin management routes (protected by admin middleware)
router.get("/admins", protect, admin, getAllAdmins); // Changed "/users" to "/admins"
router.delete("/admins/:id", protect, admin, deleteAdminById); // Changed "/users" to "/admins"

export default router;
