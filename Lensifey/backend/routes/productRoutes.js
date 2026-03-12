import express from "express";
import {
  createProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct,
  searchProducts,
  getFeaturedProducts,
} from "../controllers/productController.js";

const router = express.Router();

// 🔝 Featured Products
router.get("/featured", getFeaturedProducts);

// 🔍 SEARCH PRODUCTS (MUST BE BEFORE /:id)
router.get("/search", searchProducts);

// 📦 GET all products
router.get("/", getProducts);

// 📦 GET product by ID
router.get("/:id", getProductById);

// ➕ CREATE product
router.post("/", createProduct);

// ✏️ UPDATE product
router.put("/:id", updateProduct);

// ❌ DELETE product
router.delete("/:id", deleteProduct);

export default router;
