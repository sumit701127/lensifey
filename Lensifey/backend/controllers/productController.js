import { Product } from "../models/Product.js";

// Create a new product
export const createProduct = async (req, res) => {
  const { name, price, description, category, frameShape, material, color, rating, isFeatured, image, quantity } = req.body;

  const product = new Product({ 
    name, 
    price, 
    description, 
    category, 
    frameShape, 
    material, 
    color, 
    rating, 
    isFeatured, 
    quantity 
  });

  if (req.file) {
    product.image = `/uploads/${req.file.filename}`;
  } else if (image) {
    product.image = image;
  }

  await product.save();
  res.status(201).json(product);
};

// Get featured products
export const getFeaturedProducts = async (req, res) => {
  try {
    const products = await Product.find({ isFeatured: true });
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch featured products", error });
  }
};

// Get all products
export const getProducts = async (req, res) => {
  const products = await Product.find();
  res.json(products);
};

// Get a single product by ID
export const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.json(product);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

// Update a product
export const updateProduct = async (req, res) => {
  const { id } = req.params;
  const product = await Product.findById(id);

  if (!product) return res.status(404).json({ message: "Product not found" });

  const { name, price, description, category, frameShape, material, color, rating, isFeatured, image, quantity } = req.body;

  product.name = name;
  product.price = price;
  product.description = description;
  product.category = category;
  product.frameShape = frameShape;
  product.material = material;
  product.color = color;
  product.rating = rating;
  product.isFeatured = isFeatured;
  product.quantity = quantity;  // Update quantity

  if (req.file) {
    product.image = `/uploads/${req.file.filename}`;
  } else if (image) {
    product.image = image;
  }

  await product.save();
  res.json(product);
};

// Delete a product
export const deleteProduct = async (req, res) => {
  const { id } = req.params;
  await Product.findByIdAndDelete(id);
  res.json({ message: "Product deleted" });
};
// 🔍 Search products
export const searchProducts = async (req, res) => {
  try {
    const query = req.query.q;

    if (!query) {
      return res.json([]);
    }

    const products = await Product.find({
      $or: [
        { name: { $regex: query, $options: "i" } },
        { description: { $regex: query, $options: "i" } },
        { category: { $regex: query, $options: "i" } },
      ],
    });

    res.json(products);
  } catch (error) {
    res.status(500).json({ message: "Search failed", error });
  }
};
