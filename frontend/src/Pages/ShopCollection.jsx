import React, { useContext, useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FiShoppingBag, FiStar } from 'react-icons/fi';
import ProductModal from '../Components/ProductModal';
import ShowSearch from '../Components/ShowSearch';
import axios from 'axios';
import { toast } from 'react-toastify';
import { ShopContext } from '../Context/ShopContext';

// Custom hook to get URLSearchParams
function useQuery() {
  return new URLSearchParams(useLocation().search);
}

const ShopCollection = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const backendUrl = import.meta.env.VITE_BACKEND_URL;
  const { addToCart } = useContext(ShopContext);

  const location = useLocation();
  const query = useQuery();
  const searchTerm = query.get('search')?.toLowerCase() || '';

  // Fetch all products once on mount
  const fetchProducts = async () => {
    try {
      const response = await axios.get(`${backendUrl}/api/product/list`);
      if (response.data.success) {
        setProducts(response.data.products);
      } else {
        toast.error(response.data.message || 'Failed to fetch products');
      }
    } catch (error) {
      console.error('Error fetching products:', error);
      toast.error('Error fetching products');
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Filter products whenever products or searchTerm change
  useEffect(() => {
    if (!searchTerm) {
      setFilteredProducts(products);
    } else {
      const filtered = products.filter(
        (item) =>
          item.name?.toLowerCase().includes(searchTerm) ||
          item.category?.toLowerCase().includes(searchTerm)
      );
      setFilteredProducts(filtered);
    }
  }, [products, searchTerm]);

  return (
    <section className="py-20 bg-gradient-to-br from-zinc-950 via-gray-900 to-black text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black uppercase tracking-wider text-blue-400">
            Shop Collection
          </h2>
          <p className="mt-3 text-gray-400 text-md md:text-lg">
            Discover our full range of products.
          </p>
        </div>

        {/* Search Bar Component */}
        <ShowSearch />

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {filteredProducts.length === 0 ? (
            <p className="text-center col-span-full text-gray-400">
              No products found.
            </p>
          ) : (
            filteredProducts.map((item) => (
              <div
                key={item._id}
                className="relative bg-gradient-to-b from-gray-900 via-zinc-800 to-black border border-gray-700 rounded-2xl p-4 shadow-xl hover:shadow-blue-600/20 transition duration-300 hover:scale-105 cursor-pointer"
                onClick={() => setSelectedProduct(item)}
              >
               <div className="relative overflow-hidden rounded-2xl aspect-square group cursor-pointer">
  {/* First image (default) */}
  <img
    src={item.image?.[0] || "/placeholder.png"}
    alt={item.name}
    loading="lazy"
    className="w-full h-full object-cover rounded-2xl transition-opacity duration-500 group-hover:opacity-0"
  />
  {/* Second image (hover) - fallback to first image if missing */}
  <img
    src={item.image?.[1] || item.image?.[0] || "/placeholder.png"}
    alt={`${item.name} alternate`}
    loading="lazy"
    className="absolute inset-0 w-full h-full object-cover rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
  />
</div>


                <div className="mt-5">
                  <div className="flex justify-between items-start">
                    <h3 className="text-white font-semibold text-lg leading-tight">
                      <Link
                        to={`/product/${item._id}`}
                        onClick={(e) => e.preventDefault()}
                        className="hover:text-blue-400"
                      >
                        {item.name}
                      </Link>
                    </h3>
                    <div className="flex gap-2 items-center">
                      <span className="text-blue-400 font-bold text-lg">
                        Rs {item.new_price ?? item.price ?? 'N/A'}
                      </span>
                      {item.old_price && (
                        <span className="line-through text-gray-400 text-sm">
                          Rs {item.old_price}
                        </span>
                      )}
                    </div>
                  </div>
                  <p className="text-sm text-gray-400 capitalize">{item.category}</p>

                  <div className="mt-4 flex justify-between items-center">
                    <div className="flex items-center text-yellow-400 text-sm">
                      <FiStar className="mr-1" />
                      <span>{item.rating ?? '4.5'}</span>
                    </div>
                    <div className="flex space-x-2">
                      {(item.colors || ['#000']).map((color) => (
                        <span
                          key={color}
                          className="w-4 h-4 rounded-full ring-1 ring-gray-700 hover:scale-110 transition-transform"
                          style={{ backgroundColor: color }}
                          title={color}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Product Modal */}
      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onAddToCart={(itemId, size) => {
            addToCart(itemId, size);
            setSelectedProduct(null);
          }}
        />
      )}
    </section>
  );
};

export default ShopCollection;
