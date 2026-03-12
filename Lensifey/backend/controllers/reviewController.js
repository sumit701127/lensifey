import { Review } from "../models/Review.js";
import { Order } from "../models/Order.js";
import { Product } from "../models/Product.js";

// @desc    Create a new review
// @route   POST /api/v1/reviews
// @access  Private
export const createReview = async (req, res) => {
  try {
    const { productId, orderId, rating, comment } = req.body;

    // 1. Verify that the order belongs to the user and is 'delivered'
    const order = await Order.findOne({
      _id: orderId,
      user: req.user._id,
      status: "delivered",
    });

    if (!order) {
      return res.status(400).json({ 
        message: "You can only review products from delivered orders." 
      });
    }

    // 2. Check if product exists in that order
    const hasProduct = order.products.some(
      (p) => p.product.toString() === productId
    );

    if (!hasProduct) {
      return res.status(400).json({ message: "Product not found in this order." });
    }

    // 3. Check for existing review
    const existingReview = await Review.findOne({
      user: req.user._id,
      product: productId,
      order: orderId,
    });

    if (existingReview) {
      return res.status(400).json({ message: "You have already reviewed this product for this order." });
    }

    // 4. Create review
    const review = await Review.create({
      user: req.user._id,
      product: productId,
      order: orderId,
      rating: Number(rating),
      comment,
    });

    // 5. Update Product rating (optional but good for performance)
    const productReviews = await Review.find({ product: productId });
    const avgRating = 
      productReviews.reduce((acc, item) => item.rating + acc, 0) / productReviews.length;
    
    await Product.findByIdAndUpdate(productId, { rating: avgRating });

    res.status(201).json(review);
  } catch (error) {
    console.error("Review creation error:", error);
    res.status(500).json({ message: "Failed to submit review" });
  }
};

// @desc    Get reviews for a product
// @route   GET /api/v1/reviews/product/:productId
// @access  Public
export const getProductReviews = async (req, res) => {
  try {
    const reviews = await Review.find({ product: req.params.productId })
      .populate("user", "name")
      .sort({ createdAt: -1 });

    res.json(reviews);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch reviews" });
  }
};
