import jwt from "jsonwebtoken";
import asyncHandler from "express-async-handler";
import User from "../models/User.js";

// authMiddleware.js
const protect = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];
    console.log("Token received:", token); // Debug
    
    if (!token) {
      return res.status(401).json({ message: "Not authorized" });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    console.log("Decoded user:", decoded.id); // Debug
    
    req.user = await User.findById(decoded.id).select("-password");
    next();
  } catch (error) {
    console.error("Protect middleware error:", error);
    res.status(401).json({ message: "Not authorized" });
  }
};
export { protect };