import React, { useContext, useEffect, useState, useRef } from 'react';
import { FiStar } from 'react-icons/fi';
import ProductModal from './ProductModal';
import { ShopContext } from '../Context/ShopContext';

const New = () => {
  const { products } = useContext(ShopContext);
  const [newArrivals, setNewArrivals] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const scrollRef = useRef(null);
  const [scrollDirection, setScrollDirection] = useState('right');

  const AUTO_SCROLL_INTERVAL = 3500;

  // Get last 10 products with newest first (left to right)
  useEffect(() => {
    if (products && products.length > 0) {
      const latest = [...products].slice(-10).reverse(); // newest first
      setNewArrivals(latest);
    }
  }, [products]);

  // Scroll start position (left)
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollLeft = 0;
    }
  }, [newArrivals]);

  useEffect(() => {
    const interval = setInterval(() => {
      handleAutoScroll();
    }, AUTO_SCROLL_INTERVAL);
    return () => clearInterval(interval);
  }, [newArrivals, scrollDirection]);

  const handleAutoScroll = () => {
    const el = scrollRef.current;
    if (!el) return;

    const maxScrollLeft = el.scrollWidth - el.clientWidth;

    if (scrollDirection === 'right') {
      if (el.scrollLeft < maxScrollLeft - 5) {
        el.scrollBy({ left: 300, behavior: 'smooth' });
      } else {
        setScrollDirection('left');
      }
    } else {
      if (el.scrollLeft > 5) {
        el.scrollBy({ left: -300, behavior: 'smooth' });
      } else {
        setScrollDirection('right');
      }
    }
  };

  return (
    <section className="py-20 bg-gradient-to-br from-zinc-950 via-gray-900 to-black text-white select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black uppercase tracking-wider text-blue-400">
            New 🔥 Drops
          </h2>
          <p className="mt-3 text-gray-400 text-md md:text-lg">
            Urban essentials, fresh fits, made for the streets.
          </p>
        </div>

        {/* Horizontal scroll container - LEFT TO RIGHT */}
        <div
          ref={scrollRef}
          className="flex overflow-x-auto space-x-8 px-4 py-6 scroll-smooth snap-x hide-scrollbar"
          // No flex-row-reverse or space-x-reverse here
        >
          {newArrivals.length === 0 ? (
            <p className="col-span-full text-center text-gray-400">No new arrivals found.</p>
          ) : (
            newArrivals.map((product) => (
              <div
                key={product._id}
                className="min-w-[280px] max-w-[280px] relative bg-gradient-to-b from-gray-900 via-zinc-800 to-black border border-gray-700 rounded-2xl p-4 shadow-xl hover:shadow-blue-600/20 transition duration-300 hover:scale-105 cursor-pointer snap-start"
                onClick={() => setSelectedProduct(product)}
              >
                <div className="relative overflow-hidden rounded-xl aspect-square group">
                  {/* Product Images */}
                  <img
                    src={product.image?.[0] ?? product.image ?? '/placeholder.png'}
                    alt={product.name || 'Product Image'}
                    className="w-full h-full object-cover rounded-xl transition-opacity duration-500 group-hover:opacity-0"
                  />
                  <img
                    src={product.image?.[1] ?? product.image?.[0] ?? '/placeholder.png'}
                    alt={`${product.name} alternate`}
                    className="absolute inset-0 w-full h-full object-cover rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  />

                  {/* NEW badge */}
                  <div className="absolute top-3 left-3 z-10">
                    <span className="relative inline-block px-2 py-1 text-[10px] font-bold uppercase tracking-widest text-white bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 rounded-full shadow-lg animate-pulse">
                      NEW
                      <span className="absolute -inset-1 rounded-full blur opacity-30 bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 z-[-1]" />
                    </span>
                  </div>
                </div>

                {/* Product Info */}
                <div className="mt-5">
                  <div className="flex justify-between items-start">
                    <h3
                      className="text-white font-semibold text-lg leading-tight hover:text-blue-400"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedProduct(product);
                      }}
                    >
                      {product.name}
                    </h3>
                    <div className="flex gap-2 items-center">
                      <span className="text-blue-400 font-bold text-lg">
                        Rs {product.price}
                      </span>
                      {product.old_price && (
                        <span className="line-through text-gray-400 text-sm">
                          Rs {product.old_price}
                        </span>
                      )}
                    </div>
                  </div>
                  <p className="text-sm text-gray-400 capitalize">{product.category}</p>

                  <div className="mt-4 flex justify-between items-center">
                    <div className="flex items-center text-yellow-400 text-sm">
                      <FiStar className="mr-1" />
                      <span>{product.rating ?? '4.5'}</span>
                    </div>
                    <div className="flex space-x-2">
                      {(product.colors || ['#000']).map((color) => (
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

        {/* View All Button */}
        <div className="mt-16 text-center">
          <button
            onClick={() => (window.location.href = '/new')}
            className="inline-flex items-center px-6 py-3 text-white bg-gradient-to-r from-indigo-500 via-purple-600 to-pink-500 font-semibold rounded-xl shadow-lg transition"
          >
            Explore Full Drop
          </button>
        </div>
      </div>

      {/* Product Modal */}
      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
        />
      )}
    </section>
  );
};

export default New;
