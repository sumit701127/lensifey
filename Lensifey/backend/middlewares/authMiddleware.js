import jwt from "jsonwebtoken";
import Admin from "../models/Admin.js"; // Ensure the correct model import

export const protect = async (req, res, next) => {
  let token = req.headers.authorization?.split(" ")[1];

  if (!token) {
    return res.status(401).json({ message: "No token provided" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET); // Verify JWT
    req.user = await Admin.findById(decoded.id).select("-password"); // Attach user info to req
    if (!req.user) {
      return res.status(404).json({ message: "User not found" });
    }
    next();
  } catch (error) {
    console.error(error);
    res.status(401).json({ message: "Invalid token" });
  }
};

export const admin = (req, res, next) => {
  if (req.user && req.user.isAdmin) { // Check if the user is an admin
    next();
  } else {
    res.status(403).json({ message: "Admin access only" });
  }
};
