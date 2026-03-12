import React, { useEffect, useState } from "react";
import ProductList from "../components/ProductList";
import "../styles/Products.css";

const Productsfront = ({ onAddToCart, showLimited = false }) => {

  const [filters, setFilters] = useState({
    category: "all",
    material: "all",
    shape: "all",
    price: "all",
    rating: "all",
    color: "all",
    inStock: false,
    discount: false,
    sort: "default",
    search: ""
  });

  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFilters({
      ...filters,
      [name]: type === "checkbox" ? checked : value
    });
  };

  const handleReset = () => {
    setFilters({
      category: "all",
      material: "all",
      shape: "all",
      price: "all",
      rating: "all",
      color: "all",
      inStock: false,
      discount: false,
      sort: "default",
      search: ""
    });
  };

  const filterCount = Object.values(filters).filter(
    (val) => val !== "all" && val !== false && val !== "default"
  ).length;

  return (
    <div className="products-page">

      {/* Header */}
      <div className="products-header">
        <h2 className="products-title">All Eyewear</h2>

        <div className="header-actions">
          <button
            className="filter-toggle-btn"
            onClick={() => setShowFilters(!showFilters)}
          >
            ⚙️ Filters {filterCount > 0 && `(${filterCount})`}
          </button>
        </div>
      </div>

      <div className="products-container">

        {/* FILTER SIDEBAR */}
        <div className={`filters-sidebar ${showFilters ? "active" : ""}`}>

          <div className="filters-header">
            <h3>Filter Products</h3>
            <button className="close-filters" onClick={() => setShowFilters(false)}>
              ✕
            </button>
          </div>

          <div className="filter-group" style={{ marginBottom: '20px' }}>
            <div className="search-bar-sidebar">
              <input
                type="text"
                name="search"
                placeholder="Search products..."
                value={filters.search}
                onChange={handleChange}
                style={{
                  width: '100%',
                  padding: '10px',
                  borderRadius: '25px',
                  border: '1px solid #ddd',
                  outline: 'none',
                  fontSize: '0.9rem'
                }}
              />
            </div>
          </div>

          {/* Eyewear Type */}
          <div className="filter-group">
            <h4 className="filter-title">👓 Eyewear Type</h4>

            <div className="filter-options">
              {["all","eyeglasses","sunglasses","reading-glasses","computer-glasses", "contact-lenses"].map((type)=>(
                <label key={type} className="filter-option">

                  <input
                    type="radio"
                    name="category"
                    value={type}
                    checked={filters.category===type}
                    onChange={handleChange}
                  />

                  <span>
                    {type==="all"
                      ? "All Types"
                      : type.replace("-", " ").replace(/\b\w/g,c=>c.toUpperCase())}
                  </span>

                </label>
              ))}
            </div>
          </div>

          {/* Frame Material
          <div className="filter-group">
            <h4 className="filter-title">🧱 Frame Material</h4>

            <div className="filter-options">
              {["all","metal","plastic","acetate","titanium","wood"].map((mat)=>(
                <label key={mat} className="filter-option">

                  <input
                    type="radio"
                    name="material"
                    value={mat}
                    checked={filters.material===mat}
                    onChange={handleChange}
                  />

                  <span>
                    {mat==="all" ? "All Materials" : mat.charAt(0).toUpperCase()+mat.slice(1)}
                  </span>

                </label>
              ))}
            </div>
          </div> */}

          {/* Frame Shape */}
          <div className="filter-group">
            <h4 className="filter-title">🔶 Frame Shape</h4>

            <div className="filter-options">
              {["all","round","square","rectangle","aviator","cat-eye", "wayfarer", "geometric"].map((shape)=>(
                <label key={shape} className="filter-option">

                  <input
                    type="radio"
                    name="shape"
                    value={shape}
                    checked={filters.shape===shape}
                    onChange={handleChange}
                  />

                  <span>
                    {shape==="all"
                      ? "All Shapes"
                      : shape.replace("-", " ").replace(/\b\w/g,c=>c.toUpperCase())}
                  </span>

                </label>
              ))}
            </div>
          </div>

          {/* Price */}
          <div className="filter-group">
            <h4 className="filter-title">💰 Price Range</h4>

            <div className="filter-options">

              {[
                {value:"all",label:"All Prices"},
                {value:"0-999",label:"₹0 - ₹999"},
                {value:"1000-2999",label:"₹1000 - ₹2999"},
                {value:"3000-5999",label:"₹3000 - ₹5999"},
                {value:"6000+",label:"₹6000+"}
              ].map((range)=>(
                <label key={range.value} className="filter-option">

                  <input
                    type="radio"
                    name="price"
                    value={range.value}
                    checked={filters.price===range.value}
                    onChange={handleChange}
                  />

                  <span>{range.label}</span>

                </label>
              ))}

            </div>
          </div>

          {/* Rating */}
          <div className="filter-group">
            <h4 className="filter-title">⭐ Rating</h4>

            <div className="filter-options">

              {["all", "4", "3", "2", "1"].map((rating) => (
                <label key={rating} className="filter-option">
                  <input
                    type="radio"
                    name="rating"
                    value={rating}
                    checked={filters.rating === rating}
                    onChange={handleChange}
                  />
                  <span>
                    {rating === "all"
                      ? "All Ratings"
                      : rating === "4"
                        ? "4 Stars & Above"
                        : `${rating} Stars`}
                  </span>
                </label>
              ))}

            </div>
          </div>

          {/* Color */}
          <div className="filter-group">
            <h4 className="filter-title">🎨 Frame Color</h4>

            <div className="color-filters">

              {[
                {value:"all",color:"#f0f0f0"},
                {value:"black",color:"#000"},
                {value:"brown",color:"#8B4513"},
                {value:"gold",color:"#d4af37"},
                {value:"silver",color:"#c0c0c0"},
                {value:"blue",color:"#2563eb"}
              ].map((color)=>(
                <label key={color.value} className="color-option">

                  <input
                    type="radio"
                    name="color"
                    value={color.value}
                    checked={filters.color===color.value}
                    onChange={handleChange}
                  />

                  <span
                    className="color-dot"
                    style={{backgroundColor:color.color}}
                  />

                </label>
              ))}

            </div>
          </div>

          {/* Offers */}
          <div className="filter-group">
            <h4 className="filter-title">🏷️ Offers</h4>

            <div className="filter-options">

              <label className="filter-option">
                <input
                  type="checkbox"
                  name="inStock"
                  checked={filters.inStock}
                  onChange={handleChange}
                />
                <span>In Stock Only</span>
              </label>

              <label className="filter-option">
                <input
                  type="checkbox"
                  name="discount"
                  checked={filters.discount}
                  onChange={handleChange}
                />
                <span>On Sale</span>
              </label>

            </div>
          </div>

          {/* Buttons */}
          <div className="filter-actions">

            <button className="reset-filters" onClick={handleReset}>
              Clear All
            </button>

            <button className="apply-filters" onClick={()=>setShowFilters(false)}>
              Apply Filters
            </button>

          </div>

        </div>

        {/* PRODUCT GRID */}
        <div className="products-content">

          <ProductList
            onAddToCart={onAddToCart}
            showLimited={showLimited}
            filters={filters}
          />

        </div>

      </div>

    </div>
  );
};

export default Productsfront;