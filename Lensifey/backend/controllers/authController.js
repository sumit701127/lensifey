import  Admin  from "../models/Admin.js";
import { generateToken } from "../config/jwt.js";

// =========================
// @desc Register (Admin)
// @route POST /api/v1/auth/register
// @access Public
// =========================
export const registerAdmin = async (req, res) => {
  const { name, email, password, role } = req.body;

  try {
    const adminExist = await Admin.findOne({ email });
    if (adminExist) {
      return res.status(400).json({ message: "Admin already exists" });
    }

    const admin = await Admin.create({
      name,
      email,
      password,
      role: role || "admin",
      isAdmin: role === "admin",
    });

    res.status(201).json({
      _id: admin._id,
      name: admin.name,
      email: admin.email,
      role: admin.role,
      isAdmin: admin.isAdmin,
      token: generateToken(admin._id),
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// =========================
// @desc Login (Admin)
// @route POST /api/v1/auth/login
// @access Public
// =========================
export const loginAdmin = async (req, res) => {
  const { email, password } = req.body;

  try {
    const admin = await Admin.findOne({ email });

    if (!admin) {
      return res.status(404).json({ message: "No admin found. Please register." });
    }

    if (await admin.matchPassword(password)) {
      if (admin.role !== "admin") {
        return res.status(403).json({ message: "Access Denied: Not an Admin" });
      }

      res.json({
        token: generateToken(admin._id),
        user: {
          _id: admin._id,
          name: admin.name,
          email: admin.email,
          role: admin.role,
          isAdmin: admin.isAdmin,
        },
      });
    } else {
      res.status(401).json({ message: "Invalid Credentials" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// =========================
// @desc Get All Admins
// @route GET /api/v1/auth/admins
// @access Admin only
// =========================
export const getAllAdmins = async (req, res) => {
  try {
    const admins = await Admin.find();
    res.json(admins);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


export const deleteAdminById = async (req, res) => {
  try {
    console.log("Deleting admin:", req.params.id);

    const admin = await Admin.findById(req.params.id);
    if (!admin) {
      return res.status(404).json({ message: "Admin not found" });
    }

    await admin.deleteOne();
    res.status(200).json({ message: "Admin deleted successfully" });
  } catch (error) {
    console.error("Error deleting admin:", error);
    res.status(500).json({ message: "Server error" });
  }
};

export const adminLogin = async (req, res) => {
  try {
    const { email, password } = req.body;
    
    const admin = await Admin.findOne({ email });
    if (!admin || !(await admin.matchPassword(password))) {
      return res.status(401).json({ error: "Invalid credentials" });
    }

    // Create token with consistent field name
    const token = jwt.sign(
      { id: admin._id, role: 'admin' }, // Use 'id' consistently
      process.env.JWT_SECRET,
      { expiresIn: '30d' }
    );

    res.json({
      _id: admin._id,
      name: admin.name,
      email: admin.email,
      token
    });
  } catch (error) {
    res.status(500).json({ error: "Login failed" });
  }
};