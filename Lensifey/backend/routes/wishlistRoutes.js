import express from "express";
import { addToWishlist, removeFromWishlist, getWishlist } from "../controllers/wishlistController.js";
import { userAuth } from "../middlewares/userAuth.js";

const router = express.Router();

router.post("/wishlist/add", userAuth, addToWishlist);
router.delete("/wishlist/remove/:productId", userAuth, removeFromWishlist);
router.get("/wishlist", userAuth, getWishlist);

export default router;
