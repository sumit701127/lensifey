import React, { useState, useEffect } from "react";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const ProductForm = ({ onSubmit, initialData }) => {
  const [product, setProduct] = useState({
    name: "",
    price: "",
    category: "eyeglasses",
    frameShape: "none",
    material: "",
    color: "",
    rating: 0,
    isFeatured: false,
    description: "",
    image: "",
    quantity: "",
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialData) {
      setProduct({
        name: initialData.name || "",
        price: initialData.price || "",
        category: initialData.category || "eyeglasses",
        frameShape: initialData.frameShape || "none",
        material: initialData.material || "",
        color: initialData.color || "",
        rating: initialData.rating || 0,
        isFeatured: initialData.isFeatured || false,
        description: initialData.description || "",
        image: initialData.image || "",
        quantity: initialData.quantity || "",
      });
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setProduct({ ...product, [name]: type === "checkbox" ? checked : value });
  };

  const handleKeyPress = (e) => {
    const charCode = e.which || e.keyCode;
    const keyValue = String.fromCharCode(charCode);
    const regex = /^[A-Za-z\s]*$/;
    if (!regex.test(keyValue)) {
      e.preventDefault();
    }
  };

  const validate = () => {
    const newErrors = {};
    const nameRegex = /^[A-Za-z\s]+$/;
    const categoryRegex = /^[A-Za-z\s]+$/;

    if (!product.name.trim()) {
      newErrors.name = "Product name is required";
    } else if (!nameRegex.test(product.name)) {
      newErrors.name = "Product name should not contain numbers or symbols";
    }

    if (!product.category.trim()) {
      newErrors.category = "Category is required";
    } else if (!categoryRegex.test(product.category)) {
      newErrors.category = "Category should not contain numbers or symbols";
    }

    if (!product.price || Number(product.price) <= 0) {
      newErrors.price = "Price must be a positive number";
    }

    if (product.quantity === undefined || product.quantity === "") {
      newErrors.quantity = "Stock status is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (validate()) {
      onSubmit(product);
      toast.success(
        initialData ? "Product updated successfully!" : "Product added successfully!"
      );
      setProduct({
        name: "",
        price: "",
        category: "eyeglasses",
        frameShape: "none",
        material: "",
        color: "",
        rating: 0,
        isFeatured: false,
        description: "",
        image: "",
        quantity: "",
      });
      setErrors({});
    } else {
      toast.error("Please fix the validation errors");
    }
  };

  return (
    <>
      <form className="product-form" onSubmit={handleSubmit}>
        <h2>{initialData ? "Edit Product" : "Add New Product"}</h2>

        <div className="form-group">
          <label>Product Name</label>
          <input
            name="name"
            value={product.name}
            onChange={handleChange}
            onKeyPress={handleKeyPress}
            required
          />
          {errors.name && <p className="error">{errors.name}</p>}
        </div>

        <div className="form-group">
          <label>Price (₹)</label>
          <input
            name="price"
            type="number"
            value={product.price}
            onChange={handleChange}
            required
          />
          {errors.price && <p className="error">{errors.price}</p>}
        </div>

        <div className="form-group">
          <label>Eyewear Type (Category)</label>
          <select name="category" value={product.category} onChange={handleChange} required>
            <option value="eyeglasses">Eyeglasses</option>
            <option value="sunglasses">Sunglasses</option>
            <option value="reading-glasses">Reading Glasses</option>
            <option value="computer-glasses">Computer Glasses</option>
            <option value="contact-lenses">Contact Lenses</option>
          </select>
          {errors.category && <p className="error">{errors.category}</p>}
        </div>

        <div className="form-group">
          <label>Frame Shape</label>
          <select name="frameShape" value={product.frameShape} onChange={handleChange}>
            <option value="none">None / NA</option>
            <option value="round">Round</option>
            <option value="square">Square</option>
            <option value="rectangle">Rectangle</option>
            <option value="aviator">Aviator</option>
            <option value="cat-eye">Cat Eye</option>
            <option value="wayfarer">Wayfarer</option>
            <option value="geometric">Geometric</option>
          </select>
        </div>

        <div className="form-row" style={{ display: 'flex', gap: '15px' }}>
          <div className="form-group" style={{ flex: 1 }}>
            <label>Material</label>
            <input name="material" value={product.material} onChange={handleChange} placeholder="e.g. Titanium, Plastic" />
          </div>
          <div className="form-group" style={{ flex: 1 }}>
            <label>Color</label>
            <input name="color" value={product.color} onChange={handleChange} placeholder="e.g. Matte Black" />
          </div>
        </div>

        <div className="form-row" style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
          <div className="form-group" style={{ flex: 1 }}>
            <label>Rating (0-5)</label>
            <input name="rating" type="number" step="0.1" min="0" max="5" value={product.rating} onChange={handleChange} />
          </div>
          <div className="form-group" style={{ flex: 1, display: 'flex', alignItems: 'center', marginTop: '20px' }}>
            <input 
              type="checkbox" 
              id="isFeatured" 
              name="isFeatured" 
              checked={product.isFeatured} 
              onChange={handleChange} 
              style={{ width: '20px', height: '20px', marginRight: '10px' }}
            />
            <label htmlFor="isFeatured" style={{ marginBottom: 0, cursor: 'pointer' }}>Feature on Home Page</label>
          </div>
        </div>

        <div className="form-group">
          <label>Description</label>
          <textarea
            name="description"
            value={product.description}
            onChange={handleChange}
            rows="4"
          />
        </div>

        <div className="form-group">
          <label>Image URL</label>
          <input name="image" value={product.image} onChange={handleChange} />
        </div>

        <div className="form-group">
          <label>Stock Status</label>
          <select 
            name="quantity" 
            value={product.quantity > 0 ? "100" : "0"} 
            onChange={(e) => setProduct({ ...product, quantity: Number(e.target.value) })}
            required
          >
            <option value="100">In Stock</option>
            <option value="0">Out of Stock</option>
          </select>
          {errors.quantity && <p className="error">{errors.quantity}</p>}
        </div>

        <button type="submit" className="btn-primary">
          {initialData ? "Update Product" : "Save Product"}
        </button>
      </form>

      {/* Toast container for notifications */}
      <ToastContainer position="top-right" autoClose={3000} />
    </>
  );
};

export default ProductForm;
