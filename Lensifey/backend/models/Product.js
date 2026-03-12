import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true },
  description: { type: String },
  category: { 
    type: String, 
    required: true,
    enum: ['eyeglasses', 'sunglasses', 'reading-glasses', 'computer-glasses', 'contact-lenses'] 
  },
  frameShape: {
    type: String,
    enum: ['round', 'square', 'rectangle', 'aviator', 'cat-eye', 'wayfarer', 'geometric', 'none'],
    default: 'none'
  },
  material: { type: String, default: "" },
  color: { type: String, default: "" },
  rating: { type: Number, default: 0, min: 0, max: 5 },
  isFeatured: { type: Boolean, default: false },
  image: { type: String },
  quantity: { type: Number, required: true, default: 0 },
}, { timestamps: true });

export const Product = mongoose.models.Product || mongoose.model("Product", productSchema);
