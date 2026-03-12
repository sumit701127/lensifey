// models/Admin.js
import mongoose from "mongoose";
import bcrypt from "bcryptjs";

// Define schema for admin (could also be used for users, but it's labeled as admin here)
const adminSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: { type: String, default: "admin" },  // Default role is "admin"
    isAdmin: { type: Boolean, default: true },  // Explicitly marking the user as an admin
  },
  { timestamps: true }
);

// Hash password before saving
adminSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// Compare password for login
adminSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

// Check if the model already exists, to avoid re-definition
const Admin = mongoose.models.Admin || mongoose.model("Admin", adminSchema, "admins");

export default Admin;
