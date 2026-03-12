import jwt from "jsonwebtoken";
import Admin from "../models/Admin.js";

export const adminAuth = async (req, res, next) => {
  try {
    // 1. Get token from header
    const token = req.headers.authorization?.split(" ")[1];
    if (!token) {
      return res.status(401).json({ error: "No token provided" });
    }

    // 2. Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    // 3. Find admin - using correct field name (check your JWT payload)
    const admin = await Admin.findById(decoded.id || decoded.adminId); // Try both common field names
    
    if (!admin) {
      // 4. Check if admin was deleted
      return res.status(401).json({ 
        error: "Admin account not found or deleted",
        solution: "Please login again"
      });
    }

    // 5. Attach admin to request
    req.admin = admin; // Consistent naming
    next();
  } catch (err) {
    // Handle different error cases
    if (err.name === "TokenExpiredError") {
      return res.status(401).json({ error: "Token expired" });
    }
    if (err.name === "JsonWebTokenError") {
      return res.status(401).json({ error: "Invalid token" });
    }
    console.error("Admin auth error:", err);
    res.status(500).json({ error: "Authentication failed" });
  }
};