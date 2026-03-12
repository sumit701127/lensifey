import express from "express";
import { createReview, getProductReviews } from "../controllers/reviewController.js";
import { userAuth } from "../middlewares/userAuth.js";

const router = express.Router();

router.post("/", userAuth, createReview);
router.get("/product/:productId", getProductReviews);

export default router;
