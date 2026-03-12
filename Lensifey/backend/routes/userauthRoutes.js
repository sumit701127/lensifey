import express from "express";
import {
  registerUser,
  loginUser,
  getUserProfile,updateProfile,
} from "../controllers/userauthController.js";
import { userAuth } from "../middlewares/userAuth.js";

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);


router.get("/auth/profile", userAuth, getUserProfile);
router.put("/profile", userAuth, updateProfile);

export default router;