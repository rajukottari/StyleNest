import React, { useContext, useEffect, useState, useRef } from 'react';
import { ShopContext } from '../Context/ShopContext';
import axios from 'axios';
import ProductModal from './ProductModal'; // Your full modal component

const SearchBar = () => {
  const { search, setSearch, showSearch, setShowSearch } = useContext(ShopContext);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [allProducts, setAllProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/product/list`);
        if (response.data.success) {
          setAllProducts(response.data.products);
        }
      } catch (error) {
        console.error('Error fetching products:', error);
      }
    };
    fetchProducts();
  }, []);

  useEffect(() => {
    if (search.trim() === '') {
      setFilteredProducts([]);
    } else {
      const lowerSearch = search.toLowerCase();
      const filtered = allProducts.filter((p) =>
        p.name.toLowerCase().includes(lowerSearch) ||
        p.category.toLowerCase().includes(lowerSearch)
      );
      setFilteredProducts(filtered.slice(0, 5));
    }
  }, [search, allProducts]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setFilteredProducts([]);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelectProduct = (product) => {
    setSelectedProduct(product);
    setSearch('');
    setFilteredProducts([]);
  };

  const closeModal = () => {
    setSelectedProduct(null);
  };

  if (!showSearch) return null;

  return (
    <>
      <div className="relative w-full max-w-xl mx-auto mt-6" ref={dropdownRef}>
        {/* Search Input */}
        <div
          className="flex items-center bg-black border-2 border-red-600 rounded-full shadow-lg
          px-5 py-3 focus-within:ring-4 focus-within:ring-red-700 transition"
          style={{
            boxShadow: '0 0 15px 2px rgba(255, 0, 0, 0.6)',
            backdropFilter: 'blur(5px)',
          }}
        >
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            type="text"
            placeholder="Search products..."
            className="flex-grow text-red-400 placeholder-red-600 font-semibold text-lg outline-none bg-transparent"
            autoFocus
          />
          {search && (
            <button
              onClick={() => setSearch('')}
              aria-label="Clear search"
              className="text-red-600 hover:text-red-800 font-bold text-xl select-none transition"
              type="button"
            >
              ×
            </button>
          )}
        </div>

        {/* Dropdown */}
        {filteredProducts.length > 0 && (
          <ul
            className="absolute z-50 w-full mt-1 bg-black rounded-b-xl shadow-xl max-h-72 overflow-y-auto
            scrollbar-thin scrollbar-thumb-red-600 scrollbar-track-gray-900 border border-red-600"
            style={{ boxShadow: '0 0 20px 4px rgba(255, 0, 0, 0.7)' }}
          >
            {filteredProducts.map((product) => (
              <li
                key={product._id}
                onClick={() => handleSelectProduct(product)}
                className="flex items-center gap-4 px-4 py-3 cursor-pointer hover:bg-red-900 transition rounded-b-xl"
              >
                <img
                  src={product.image?.[0] ?? '/placeholder.png'}
                  alt={product.name}
                  className="w-14 h-14 object-cover rounded-lg border-2 border-red-600 shadow-red-glow"
                  style={{ boxShadow: '0 0 8px 2px rgba(255, 0, 0, 0.7)' }}
                />
                <div>
                  <p className="font-bold text-red-500">{product.name}</p>
                  <p className="text-sm text-red-700 italic">{product.category}</p>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Product Modal */}
      {selectedProduct && (
        <ProductModal product={selectedProduct} onClose={closeModal} />
      )}
    </>
  );
};

export default SearchBar;
