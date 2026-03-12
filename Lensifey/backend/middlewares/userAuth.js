import jwt from "jsonwebtoken";
import User from "../models/User.js";
import Admin from "../models/Admin.js";

export const userAuth = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ message: "No token provided" });
    }

    const token = authHeader.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Try finding in User collection first
    let user = await User.findById(decoded.id).select("-password");

    // Fallback to Admin collection
    if (!user) {
      user = await Admin.findById(decoded.id).select("-password");
    }

    if (!user) {
      console.warn(`User Auth Failed: ID ${decoded.id} not found.`);
      return res.status(401).json({ message: "User not found. Please login again." });
    }

    req.user = user;
    next();
  } catch (error) {
    console.error("User Auth Error:", error.message);
    res.status(401).json({ message: "Invalid or expired token" });
  }
};
