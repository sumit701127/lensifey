import React, { useEffect, useState } from "react";
import { createProduct, deleteProduct, getAllProducts, updateProduct } from "../api/adminApi";
import AdminNavbar from "../components/AdminNavbar";
import AdminSidebar from "../components/AdminSidebar";
import ProductForm from "../components/ProductForm";
import ProductTable from "../components/ProductTable";

import "../css/product.css"

const Products = () => {
  const [products, setProducts] = useState([]);
  const [editingProduct, setEditingProduct] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  const fetchProducts = async () => {
    const { data } = await getAllProducts();
    setProducts(data);
  };

  const handleSave = async (product) => {
    if (editingProduct) {
      await updateProduct(editingProduct._id, product);
    } else {
      await createProduct(product);
    }
    setEditingProduct(null);
    fetchProducts();
  };

  const handleEdit = (product) => {
    setEditingProduct(product);
  };

  const handleDelete = async (id) => {
    await deleteProduct(id);
    fetchProducts();
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const filteredProducts = products.filter(product => 
    product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product._id.includes(searchTerm)
  );

  return (
    <div className="admin-layout">
      <AdminNavbar onSearch={setSearchTerm} />
      <AdminSidebar />
      <main className="admin-content">
        <h1>Products</h1>
        <ProductForm onSubmit={handleSave} initialData={editingProduct} />
        <ProductTable products={filteredProducts} onEdit={handleEdit} onDelete={handleDelete} />
      </main>
    </div>
  );
};

export default Products;
