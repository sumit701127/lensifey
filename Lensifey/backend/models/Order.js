import mongoose from "mongoose";

const orderSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },
    guestDetails: {
      name: { type: String },
      email: {
        type: String,
        match: [/^\S+@\S+\.\S+$/, "Please provide a valid email address"],
      },
    },
    products: [
      {
        product: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Product",
        },
        name: String,
        price: Number,
        quantity: Number,
      },
    ],
    totalPrice: { type: Number, required: true },
    address: { type: String, required: true },
    paymentMethod: {
      type: String,
      enum: ["cod", "razorpay"],
    },
    status: {
      type: String,
      enum: ["pending", "processing", "shipped", "delivered", "cancelled"],
      default: "pending",
    },
    updatedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Admin", // Reference to the Admin model
      default: null,
    },
  },
  { timestamps: true }
);

// Enable virtuals in toJSON output
orderSchema.set('toJSON', { virtuals: true });

orderSchema.virtual('updatedByName').get(function() {
  return this.updatedBy?.name || 'System';
});

export const Order = mongoose.models.Order || mongoose.model("Order", orderSchema);