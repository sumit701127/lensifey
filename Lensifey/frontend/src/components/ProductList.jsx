// components/ProductList.js
// export const allProducts = [
//   // Silk Shawls
//   {
//     id: 1,
//     name: "Muga Silk Shawl",
//     category: "Silk Shawls",
//     image: "https://images.unsplash.com/photo-1627726997943-6e397135f78a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8QSUyMGhhbmRjcmFmdGVkJTIwTXVnYSUyMFNpbGslMjBTaGF3bCUyMGZyb20lMjBBc3NhbS58ZW58MHx8MHx8fDA%3D",
//     price: 5000,
//     description: "A handcrafted Muga Silk Shawl from Assam.",
//   },
//   {
//     id: 2,
//     name: "Eri Silk Shawl",
//     category: "Silk Shawls",
//     image: "https://imgs.search.brave.com/GEo6OO89kI6JkmG5MU9pTlJDumvcVn92Q0aPvsfgOlY/rs:fit:500:0:0:0/g:ce/aHR0cHM6Ly9rb3Jv/YmlkZXNpZ24uY29t/L2Nkbi9zaG9wL2Zp/bGVzLzAwMS01Xzhi/YTFmMGEzLTRjOWUt/NDg2ZC1iYjg2LTk5/ZWQyY2FkM2E5MS5q/cGc_dj0xNzE1Mjc3/MjU5JndpZHRoPTUz/Mw",
//     price: 4500,
//     description: "A beautiful Eri Silk Shawl from Assam.",
//   },
//   {
//     id: 3,
//     name: "Innaphi Shawl",
//     category: "Silk Shawls",
//     image: "https://images.unsplash.com/photo-1641305534843-b7447fbc1c21?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NjN8fFRyYWRpdGlvbmFsJTIwSW5uYXBoaSUyMFNoYXdsJTIwZnJvbSUyME1hbmlwdXIlMkMlMjBtYWRlJTIwd2l0aCUyMHNpbGsufGVufDB8fDB8fHww",
//     price: 6000,
//     description: "Traditional Innaphi Shawl from Manipur, made with silk.",
//   },
//   {
//     id: 4,
//     name: "Kharwa Silk Shawl",
//     category: "Silk Shawls",
//     image: "https://images.unsplash.com/photo-1662633272540-16cf757d4cb8?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NDN8fEx1eHVyaW91cyUyMEtoYXJ3YSUyMFNpbGslMjBTaGF3bCUyMGZyb20lMjB0aGUlMjBub3J0aGVhc3QlMjByZWdpb258ZW58MHx8MHx8fDA%3D",
//     price: 5500,
//     description: "Luxurious Kharwa Silk Shawl from the northeast region.",
//   },
//   {
//     id: 5,
//     name: "Phanek Silk Shawl",
//     category: "Silk Shawls",
//     image: "https://imgs.search.brave.com/0pqAeR-7jRXvIFJByc-vPs47Iw7Tb1IKUKBfCWG1qj0/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly80Lmlt/aW1nLmNvbS9kYXRh/NC9TVi9YTS9BTkRS/T0lELTc0MDg4NDQ2/L3Byb2R1Y3QtNTAw/eDUwMC5qcGVn",
//     price: 4800,
//     description: "Elegant Phanek Silk Shawl from Manipur.",
//   },
//   {
//     id: 6,
//     name: "Brocade Silk Shawl",
//     category: "Silk Shawls",
//     image: "https://imgs.search.brave.com/fCjxo7mbzH4B8XyLzjO2xp0Sr6Q-J6yCZAq7MmBSek0/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pLmV0/c3lzdGF0aWMuY29t/LzExODYyNDU1L3Iv/aWwvODNmNzI5LzMw/NTE0MDk3MTUvaWxf/MzQweDI3MC4zMDUx/NDA5NzE1X2p0YW8u/anBn",
//     price: 7000,
//     description: "Rich brocade silk shawl, intricately woven from Assam.",
//   },
//   {
//     id: 7,
//     name: "Patola Silk Shawl",
//     category: "Silk Shawls",
//     image: "https://imgs.search.brave.com/aK9M2e6U3vVTrPhBvXNaZwGUH2vS7HO5O3IRHAvVQRk/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9ibG9n/LmczZmFzaGlvbi5j/b20vd3AtY29udGVu/dC91cGxvYWRzLzIw/MTkvMDkvc2FyZWUt/MS1lMTU5NjYxMjAy/OTI0Mi5qcGc",
//     price: 8000,
//     description: "Traditional Patola Silk Shawl with vibrant patterns.",
//   },

//   // Wool Shawls
//   {
//     id: 8,
//     name: "Naga Wool Shawl",
//     category: "Wool Shawls",
//     image: "https://plus.unsplash.com/premium_photo-1737370660042-fb4a0a03a7c5?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8SGFuZHdvdmVuJTIwTmFnYSUyMFdvb2wlMjBTaGF3bCUyQyUyMHdhcm0lMjBhbmQlMjBjb3p5JTIwZm9yJTIwd2ludGVyc3xlbnwwfHwwfHx8MA%3D%3D",
//     price: 4000,
//     description: "Handwoven Naga Wool Shawl, warm and cozy for winters.",
//   },
//   {
//     id: 9,
//     name: "Konyak Wool Shawl",
//     category: "Wool Shawls",
//     image: "https://images.unsplash.com/photo-1693988112036-fbb124e6b082?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fFRyYWRpdGlvbmFsJTIwS29ueWFrJTIwV29vbCUyMFNoYXdsJTIwZnJvbSUyME5hZ2FsYW5kfGVufDB8fDB8fHww",
//     price: 4500,
//     description: "Traditional Konyak Wool Shawl from Nagaland.",
//   },
//   {
//     id: 10,
//     name: "Apatani Wool Shawl",
//     category: "Wool Shawls",
//     image: "https://tse1.mm.bing.net/th?id=OIP.ZE0mHiyOqX1fCHADrNQvcAHaE8&w=316&h=316&c=7",
//     price: 3800,
//     description: "Wool Shawl made by the Apatani tribe of Arunachal Pradesh.",
//   },
//   {
//     id: 11,
//     name: "Mizo Wool Shawl",
//     category: "Wool Shawls",
//     image: "https://tse4.mm.bing.net/th?id=OIP.vxFbtQD8r4dc6ptNbHVTeAHaFj&w=355&h=355&c=7",
//     price: 4000,
//     description: "Handcrafted Mizo Wool Shawl from Mizoram.",
//   },
//   {
//     id: 12,
//     name: "Garo Wool Shawl",
//     category: "Wool Shawls",
//     image: "https://tse2.mm.bing.net/th?id=OIP.qhX2gtS-h8IBXe4mH42QeQHaFj&w=355&h=355&c=7",
//     price: 4600,
//     description: "Traditional Garo Wool Shawl from Meghalaya.",
//   },
//   {
//     id: 13,
//     name: "Khasi Wool Shawl",
//     category: "Wool Shawls",
//     image: "https://tse2.mm.bing.net/th?id=OIP.XLN0vBdfuZvY7bAyBX_TMgHaFj&w=355&h=355&c=7",
//     price: 5000,
//     description: "Khasi Wool Shawl, woven with care by artisans of Meghalaya.",
//   },
//   {
//     id: 14,
//     name: "Lushai Wool Shawl",
//     category: "Wool Shawls",
//     image: "https://tse1.mm.bing.net/th?id=OIP.25XzHi0GOfTJNZQRSRng-QHaJ4&w=474&h=474&c=7",
//     price: 5500,
//     description: "A warm Lushai Wool Shawl from the Mizo people.",
//   },

//   // Cotton Shawls
//   {
//     id: 15,
//     name: "Gamosa Cotton Shawl",
//     category: "Cotton Shawls",
//     image: "",
//     price: 1500,
//     description: "A traditional Gamosa Cotton Shawl from Assam.",
//   },
//   {
//     id: 16,
//     name: "Phanek Cotton Shawl",
//     category: "Cotton Shawls",
//     image: "https://tse4.mm.bing.net/th?id=OIP.D_w7pSgvL1lw2GCA9rlkYQHaKO&w=474&h=474&c=7",
//     price: 1800,
//     description: "Cotton Phanek Shawl from Manipur, handwoven with intricate designs.",
//   },
//   {
//     id: 17,
//     name: "Risa Cotton Shawl",
//     category: "Cotton Shawls",
//     image: "https://tse3.mm.bing.net/th?id=OIP.iyb-7iwb1V-3u6XhRF5INgHaJ4&w=474&h=474&c=7",
//     price: 2000,
//     description: "Traditional Risa Cotton Shawl from Tripura.",
//   },
//   {
//     id: 18,
//     name: "Kashmiri Cotton Shawl",
//     category: "Cotton Shawls",
//     image: "https://tse1.mm.bing.net/th?id=OIP.zcx6uYFVtPFTGg35052c7AHaLH&w=474&h=474&c=7",
//     price: 2200,
//     description: "A handwoven Kashmiri Cotton Shawl with beautiful patterns.",
//   },
//   {
//     id: 19,
//     name: "Assamese Cotton Shawl",
//     category: "Cotton Shawls",
//     image: "https://tse2.mm.bing.net/th?id=OIP.I8umqw9Jc0G0ugn2sJR5bgAAAA&w=449&h=449&c=7",
//     price: 1600,
//     description: "A traditional Assamese Cotton Shawl, perfect for any occasion.",
//   },
//   {
//     id: 20,
//     name: "Nagaland Cotton Shawl",
//     category: "Cotton Shawls",
//     image: "https://tse3.mm.bing.net/th?id=OIP.tYRps-j2Aj0PyRHBUYSe7gHaJ4&w=474&h=474&c=7",
//     price: 1700,
//     description: "Handwoven Cotton Shawl from Nagaland with unique patterns.",
//   },
//   {
//     id: 21,
//     name: "Bodo Cotton Shawl",
//     category: "Cotton Shawls",
//     image: "https://tse1.mm.bing.net/th?id=OIP.9mBYI6163VXdSp66MzQHTAHaHa&w=474&h=474&c=7",
//     price: 1900,
//     description: "A beautiful Bodo Cotton Shawl from Assam.",
//   },

//   // Tribal Shawls
//   {
//     id: 22,
//     name: "Ao Tribal Shawl",
//     category: "Tribal Shawls",
//     image: "https://tse2.mm.bing.net/th?id=OIP.1K4IDl6h9gzxm9gmbaz0qwHaFX&w=343&h=343&c=7",
//     price: 4000,
//     description: "Ao Tribal Shawl from Nagaland, handcrafted with love.",
//   },
//   {
//     id: 23,
//     name: "Khasi Tribal Shawl",
//     category: "Tribal Shawls",
//     image: "https://tse3.mm.bing.net/th/id/OIP.ZrfITRW0SjxQi2KwdNzypwHaFj?w=355&h=355&c=7",
//     price: 4500,
//     description: "A beautifully woven Khasi Tribal Shawl from Meghalaya.",
//   },
//   {
//     id: 24,
//     name: "Nyishi Tribal Shawl",
//     category: "Tribal Shawls",
//     image: "https://tse1.mm.bing.net/th?id=OIP.IE37xGHtNZAGI8FJF15EnQHaL3&w=474&h=474&c=7",
//     price: 5000,
//     description: "A warm and cozy Nyishi Tribal Shawl from Arunachal Pradesh.",
//   },
//   {
//     id: 25,
//     name: "Lepcha Tribal Shawl",
//     category: "Tribal Shawls",
//     image: "https://tse1.mm.bing.net/th?id=OIP.fqHgPxifuNrovASvuFiLKAHaE5&w=313&h=313&c=7",
//     price: 4800,
//     description: "Lepcha Tribal Shawl, handmade in Sikkim.",
//   },
//   {
//     id: 26,
//     name: "Mising Tribal Shawl",
//     category: "Tribal Shawls",
//     image: "https://tse2.mm.bing.net/th?id=OIP.OJDng5jJkWrxkj0sbQ6qtAHaEK&w=266&h=266&c=7",
//     price: 4200,
//     description: "Handwoven Mising Tribal Shawl from Assam.",
//   },
//   {
//     id: 27,
//     name: "Bodo Tribal Shawl",
//     category: "Tribal Shawls",
//     image: "https://tse2.mm.bing.net/th?id=OIP.68foXAnZP12lUqUcbZOX3AHaFx&w=369&h=369&c=7",
//     price: 4600,
//     description: "A traditional Bodo Tribal Shawl from Assam.",
//   },
//   {
//     id: 28,
//     name: "Adi Tribal Shawl",
//     category: "Tribal Shawls",
//     image: "https://tse4.mm.bing.net/th?id=OIP.5RUPuBIN_X4Hfnk2tFkxUAHaJQ&w=474&h=474&c=7",
//     price: 5000,
//     description: "A beautiful Adi Tribal Shawl from Arunachal Pradesh.",
//   },
// ];
import React, { useEffect, useState, useMemo, useCallback } from "react";
import axios from "axios";
import ProductCard from "./ProductCard";
import "../styles/Products.css";

const PRODUCTS_PER_PAGE = 8; // Increased for better grid layout
const PAGINATION_OPTIONS = [8, 12, 24, 48];

const ProductList = ({ filters }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [productsPerPage, setProductsPerPage] = useState(PRODUCTS_PER_PAGE);
  const [paginationType, setPaginationType] = useState("numbered"); // 'numbered', 'load-more', 'infinite'

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);
        const res = await axios.get("http://localhost:5000/api/v1/products");
        setProducts(res.data);
      } catch (err) {
        console.error("Failed to fetch products:", err);
        setError("Failed to load products. Please try again.");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  // 🔹 ADVANCED FILTER + SORT
  const filteredProducts = useMemo(() => {
    let filtered = [...products];

    // Category filter
    if (filters?.category && filters.category !== "all") {
      filtered = filtered.filter((p) =>
        p.category?.toLowerCase().includes(filters.category.toLowerCase())
      );
    }

    // Material filter
    if (filters?.material && filters.material !== "all") {
      filtered = filtered.filter((p) =>
        p.material?.toLowerCase().includes(filters.material.toLowerCase())
      );
    }

    // Frame Shape filter
    if (filters?.shape && filters.shape !== "all") {
      filtered = filtered.filter((p) =>
        p.frameShape?.toLowerCase() === filters.shape.toLowerCase()
      );
    }

    // Price filter
if (filters?.price && filters.price !== "all") {

  filtered = filtered.filter(p => {
    const price = Number(p.price);

    if (filters.price === "0-999") return price <= 999;

    if (filters.price === "1000-2999") return price >= 1000 && price <= 2999;

    if (filters.price === "3000-5999") return price >= 3000 && price <= 5999;

    if (filters.price === "6000+") return price >= 6000;

    return true;
  });

}

    // Rating filter
    if (filters?.rating && filters.rating !== "all") {
      const targetRating = parseInt(filters.rating);
      if (!isNaN(targetRating)) {
        if (targetRating === 4) {
          // 4 and above
          filtered = filtered.filter(p => (p.rating || 0) >= 4);
        } else {
          // Exactly that many stars (e.g. 3 stars means 3.0 to 3.9)
          filtered = filtered.filter(p => 
            Math.floor(p.rating || 0) === targetRating
          );
        }
      }
    }

    // Color filter
    if (filters?.color && filters.color !== "all") {
      filtered = filtered.filter(p => 
        p.color?.toLowerCase() === filters.color.toLowerCase()
      );
    }

    // In stock filter
    if (filters?.inStock) {
      filtered = filtered.filter(p => p.quantity > 0);
    }

    // Discount filter
    if (filters?.discount) {
      filtered = filtered.filter(p => p.discount > 0);
    }

    // Sorting
    if (filters?.sort && filters.sort !== "default") {
      switch(filters.sort) {
        case "low-high":
          filtered.sort((a, b) => a.price - b.price);
          break;
        case "high-low":
          filtered.sort((a, b) => b.price - a.price);
          break;
        case "rating":
          filtered.sort((a, b) => b.rating - a.rating);
          break;
        case "popular":
          filtered.sort((a, b) => b.popularity - a.popularity);
          break;
        case "newest":
          filtered.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
          break;
        default:
          break;
      }
    }

    // Search filter (name or category)
    if (filters?.search && filters.search.trim() !== "") {
      const term = filters.search.toLowerCase();
      filtered = filtered.filter(p => 
        p.name?.toLowerCase().includes(term) ||
        p.category?.toLowerCase().includes(term)
      );
    }

    return filtered;
  }, [products, filters]);

  // 🔹 PAGINATION CALCULATIONS
  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);
  const startIndex = (currentPage - 1) * productsPerPage;
  const endIndex = Math.min(startIndex + productsPerPage, filteredProducts.length);

  const paginatedProducts = useMemo(() => {
    return filteredProducts.slice(startIndex, endIndex);
  }, [filteredProducts, startIndex, endIndex]);

  const totalProducts = filteredProducts.length;

  // 🔹 RESET PAGE ON FILTER CHANGE
  useEffect(() => {
    setCurrentPage(1);
  }, [filters, productsPerPage]);

  // 🔹 PAGINATION LOGIC
  const getPageNumbers = () => {
    const delta = 2; // Number of pages to show around current page
    const range = [];
    const rangeWithDots = [];
    let l;

    for (let i = 1; i <= totalPages; i++) {
      if (
        i === 1 ||
        i === totalPages ||
        (i >= currentPage - delta && i <= currentPage + delta)
      ) {
        range.push(i);
      }
    }

    range.forEach((i) => {
      if (l) {
        if (i - l === 2) {
          rangeWithDots.push(l + 1);
        } else if (i - l !== 1) {
          rangeWithDots.push("...");
        }
      }
      rangeWithDots.push(i);
      l = i;
    });

    return rangeWithDots;
  };

  const goToPage = useCallback((page) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
    window.scrollTo({ top: 400, behavior: "smooth" });
  }, [totalPages]);

  const handleLoadMore = () => {
    if (currentPage < totalPages) {
      setCurrentPage(prev => prev + 1);
    }
  };

  // 🔹 INFINITE SCROLL (Simulated)
  const handleScroll = useCallback(() => {
    if (paginationType !== "infinite" || loading) return;
    
    const scrollTop = document.documentElement.scrollTop;
    const scrollHeight = document.documentElement.scrollHeight;
    const clientHeight = document.documentElement.clientHeight;
    
    if (scrollTop + clientHeight >= scrollHeight - 100 && currentPage < totalPages) {
      setCurrentPage(prev => prev + 1);
    }
  }, [paginationType, loading, currentPage, totalPages]);

  useEffect(() => {
    if (paginationType === "infinite") {
      window.addEventListener("scroll", handleScroll);
      return () => window.removeEventListener("scroll", handleScroll);
    }
  }, [paginationType, handleScroll]);

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loader"></div>
        <p>Loading products...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-container">
        <div className="error-icon">⚠️</div>
        <h3>{error}</h3>
        <button 
          className="retry-btn"
          onClick={() => window.location.reload()}
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="products-wrapper">
      {/* Products Info Bar */}
      <div className="products-info-bar">
        <div className="results-info">
          <span className="results-count">
            Showing <strong>{startIndex + 1}-{endIndex}</strong> of <strong>{totalProducts}</strong> products
          </span>
          {filters && Object.values(filters).some(f => f !== "all" && f !== false && f !== "default") && (
            <span className="filtered-badge">
              Filtered ({totalProducts} results)
            </span>
          )}
        </div>
        
        <div className="pagination-controls-top">
          <div className="items-per-page">
            <label htmlFor="itemsPerPage">Show:</label>
            <select
              id="itemsPerPage"
              value={productsPerPage}
              onChange={(e) => {
                setProductsPerPage(Number(e.target.value));
                setCurrentPage(1);
              }}
            >
              {PAGINATION_OPTIONS.map(num => (
                <option key={num} value={num}>{num}</option>
              ))}
            </select>
          </div>
          
          <div className="pagination-style">
            <label htmlFor="paginationType">Pagination:</label>
            <select
              id="paginationType"
              value={paginationType}
              onChange={(e) => {
                setPaginationType(e.target.value);
                setCurrentPage(1);
              }}
            >
              <option value="numbered">Numbered Pages</option>
              <option value="load-more">Load More</option>
              <option value="infinite">Infinite Scroll</option>
            </select>
          </div>
        </div>
      </div>

      {/* Product Grid */}
      <div className="product-grid">
        {paginatedProducts.length === 0 ? (
          <div className="no-results">
            <div className="no-results-icon">🔍</div>
            <h3>No products found</h3>
            <p>Try adjusting your filters or search terms</p>
            <button 
              className="clear-all-btn"
              onClick={() => window.location.reload()}
            >
              Reset Filters
            </button>
          </div>
        ) : (
          paginatedProducts.map(product => (
            <ProductCard key={product._id} product={product} />
          ))
        )}
      </div>

      {/* Advanced Pagination */}
      {paginationType === "numbered" && totalPages > 1 && (
        <div className="advanced-pagination">
          {/* Quick Navigation */}
          <div className="pagination-quick-nav">
            <button
              className="pagination-btn first-page"
              disabled={currentPage === 1}
              onClick={() => goToPage(1)}
              title="First Page"
            >
              ≪
            </button>
            
            <button
              className="pagination-btn prev-page"
              disabled={currentPage === 1}
              onClick={() => goToPage(currentPage - 1)}
              title="Previous Page"
            >
              ←
            </button>

            {/* Page Numbers */}
            <div className="page-numbers">
              {getPageNumbers().map((pageNum, index) => (
                pageNum === "..." ? (
                  <span key={`dots-${index}`} className="page-dots">…</span>
                ) : (
                  <button
                    key={pageNum}
                    className={`page-btn ${currentPage === pageNum ? "active" : ""}`}
                    onClick={() => goToPage(pageNum)}
                  >
                    {pageNum}
                  </button>
                )
              ))}
            </div>

            <button
              className="pagination-btn next-page"
              disabled={currentPage === totalPages}
              onClick={() => goToPage(currentPage + 1)}
              title="Next Page"
            >
              →
            </button>
            
            <button
              className="pagination-btn last-page"
              disabled={currentPage === totalPages}
              onClick={() => goToPage(totalPages)}
              title="Last Page"
            >
              ≫
            </button>
          </div>

          {/* Page Jump */}
          <div className="page-jump">
            <span>Go to page:</span>
            <input
              type="number"
              min="1"
              max={totalPages}
              value={currentPage}
              onChange={(e) => {
                const page = parseInt(e.target.value);
                if (!isNaN(page)) {
                  goToPage(Math.max(1, Math.min(page, totalPages)));
                }
              }}
              onKeyPress={(e) => {
                if (e.key === "Enter") {
                  const page = parseInt(e.target.value);
                  if (!isNaN(page)) {
                    goToPage(Math.max(1, Math.min(page, totalPages)));
                  }
                }
              }}
            />
            <span className="total-pages">of {totalPages}</span>
          </div>
        </div>
      )}

      {/* Load More Button */}
      {paginationType === "load-more" && currentPage < totalPages && (
        <div className="load-more-container">
          <button 
            className="load-more-btn"
            onClick={handleLoadMore}
            disabled={loading}
          >
            {loading ? "Loading..." : `Load More (${totalProducts - endIndex} more)`}
          </button>
          <div className="progress-bar">
            <div 
              className="progress-fill"
              style={{ width: `${(endIndex / totalProducts) * 100}%` }}
            ></div>
          </div>
        </div>
      )}

      {/* Infinite Scroll Indicator */}
      {paginationType === "infinite" && currentPage < totalPages && (
        <div className="infinite-scroll-indicator">
          <div className="loading-dots">
            <div className="dot"></div>
            <div className="dot"></div>
            <div className="dot"></div>
          </div>
          <p>Loading more products...</p>
        </div>
      )}

      {/* Products Per Page & Pagination Type at Bottom */}
      {paginationType !== "numbered" && totalPages > 1 && (
        <div className="pagination-summary">
          <div className="page-summary">
            Page <strong>{currentPage}</strong> of <strong>{totalPages}</strong>
          </div>
          <div className="pagination-stats">
            <span className="stat">
              <strong>{endIndex}</strong> of <strong>{totalProducts}</strong> products
            </span>
            <button
              className="go-to-top"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              title="Go to top"
            >
              ↑ Top
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductList;
