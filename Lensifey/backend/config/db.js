import mongoose from "mongoose";

export const connectDB = async () => {
  if (!process.env.MONGO_URI) {
    console.error("MONGO_URI not defined in environment");
    throw new Error("Missing database connection string");
  }

  try {
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("MongoDB Connected");
  } catch (error) {
    console.error("Failed to connect to MongoDB:", error.message || error);
    // Do not crash immediately so that higher-level logic can decide
    // (e.g. retry or log) but for now rethrow so server setup halts.
    throw error;
  }
};
