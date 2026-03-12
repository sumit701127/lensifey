import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import morgan from "morgan";
import dns from 'node:dns';
import { connectDB } from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import userauthRoutes from "./routes/userauthRoutes.js";
import productRoutes from "./routes/productRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";
import reviewRoutes from "./routes/reviewRoutes.js";
import { errorHandler } from "./middlewares/errorMiddleware.js";
import dashboardRoutes from "./routes/dashboardRoutes.js";  // Update the path if necessary
import wishlistRoutes from "./routes/wishlistRoutes.js";

dns.setServers(['8.8.8.8', '8.8.4.4']); // Forces Node to use Google DNS

dotenv.config();

// Connect to database
connectDB();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(morgan("dev"));
app.use(express.json());




// Static folder for uploads
app.use("/uploads", express.static("uploads"));

// API Routes
app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/products", productRoutes);
app.use("/api/v1/orders", orderRoutes);
app.use("/api/v1/reviews", reviewRoutes);
app.use("/api/v1", wishlistRoutes);
app.use("/api/v1", userauthRoutes);



app.use("/api/v1", dashboardRoutes); 
// Error handler (should be last middleware)
app.use(errorHandler);

// Start server
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
