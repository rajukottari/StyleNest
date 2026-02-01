import React, { useContext, useState, useEffect } from 'react';
import { FiX, FiShoppingBag, FiStar } from 'react-icons/fi';
import { toast } from 'react-toastify';
import { ShopContext } from '../Context/ShopContext';

const ProductModal = ({ product, onClose }) => {
  const [selectedSizes, setSelectedSizes] = useState([]);
  const { addToCart } = useContext(ShopContext);
  const [showFrontImage, setShowFrontImage] = useState(true);

  useEffect(() => {
    setSelectedSizes([]);
    setShowFrontImage(true); // Reset to front image on product change
  }, [product]);

  if (!product) {
    return (
      <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50">
        <div className="text-white text-xl">Loading product...</div>
      </div>
    );
  }

  const sizesArray = Array.isArray(product.sizes)
    ? product.sizes.map(s => String(s).toUpperCase())
    : [];

  const toggleSize = (sizeItem) => {
    setSelectedSizes(prev =>
      prev.includes(sizeItem)
        ? prev.filter(s => s !== sizeItem)
        : [...prev, sizeItem]
    );
  };

  const handleAddToCart = () => {
    if (selectedSizes.length === 0) {
      toast.error('Please select at least one size');
      return;
    }
    addToCart(product._id, selectedSizes);
    toast.success('Added to cart successfully');
  };

  const displayedImage = showFrontImage
    ? product.image?.[0] || '/placeholder.png'
    : product.image?.[1] || product.image?.[0] || '/placeholder.png';

  return (
    <div
      className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 transition-all duration-300"
      onClick={onClose}
    >
      <div
        className="relative bg-gray-950 border border-white/10 shadow-2xl rounded-3xl max-w-4xl w-full mx-4 p-6 md:p-10 text-white"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          className="absolute top-4 right-4 text-gray-400 hover:text-white hover:scale-110 transition"
          onClick={onClose}
          aria-label="Close modal"
          type="button"
        >
          <FiX size={28} />
        </button>

        {/* Modal Content */}
        <div className="flex flex-col md:flex-row gap-10">
          {/* Clickable Image Area */}
          <div
            className="relative w-full md:w-1/2 h-64 md:h-[420px] rounded-2xl overflow-hidden shadow-md select-none cursor-pointer"
            onClick={() => setShowFrontImage(!showFrontImage)}
            aria-label="Toggle product images"
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                setShowFrontImage(!showFrontImage);
                e.preventDefault();
              }
            }}
          >
            <img
              src={displayedImage}
              alt={product.name || 'Product Image'}
              onError={(e) => (e.target.src = '/placeholder.png')}
              loading="lazy"
              className="w-full h-full object-cover rounded-2xl shadow-lg transition-transform duration-500 hover:scale-105 hover:brightness-110"
            />

            {/* FRONT banner on front image */}
            {showFrontImage && (
              <div className="absolute top-3 left-3">
                <span className="relative inline-block px-2 py-1 text-[10px] font-bold uppercase tracking-widest text-white bg-gradient-to-r from-green-400 via-teal-500 to-cyan-600 rounded-full shadow-lg animate-pulse">
                  FRONT
                  <span className="absolute -inset-1 rounded-full blur opacity-30 bg-gradient-to-r from-green-400 via-teal-500 to-cyan-600 z-[-1]"></span>
                </span>
              </div>
            )}

            {/* BACK banner on back image */}
            {!showFrontImage && (
              <div className="absolute top-3 left-3">
                <span className="relative inline-block px-2 py-1 text-[10px] font-bold uppercase tracking-widest text-white bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 rounded-full shadow-lg animate-pulse">
                  BACK
                  <span className="absolute -inset-1 rounded-full blur opacity-30 bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 z-[-1]"></span>
                </span>
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="flex flex-col justify-between md:w-1/2">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-1 tracking-tight text-white drop-shadow">
                {product.name}
              </h2>

              {/* Category */}
              <p className="text-sm text-gray-400 uppercase tracking-wide mb-3">
                {product.category || 'Uncategorized'}
              </p>

              <p className="text-gray-300 text-sm mb-4 leading-relaxed">
                {product.description}
              </p>

              {/* Price */}
              <div className="flex gap-4 items-center mb-3">
                <span className="text-2xl font-semibold text-emerald-400">
                  Rs {product.price}
                </span>
              </div>

              {/* Rating */}
              <div className="flex items-center text-yellow-400 text-sm mb-5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <FiStar
                    key={i}
                    className={
                      i < Math.round(product.rating ?? 4.5)
                        ? 'text-yellow-400'
                        : 'text-gray-600'
                    }
                  />
                ))}
                <span className="ml-2 text-white">{product.rating ?? '4.5'}</span>
              </div>

              {/* Size Selection */}
              <div className="mb-6">
                <span className="block mb-3 text-gray-400 font-semibold text-lg">
                  Select Sizes
                </span>
                <div className="flex flex-wrap gap-4">
                  {sizesArray.length > 0 ? (
                    sizesArray.map((sizeItem, index) => {
                      const isSelected = selectedSizes.includes(sizeItem);
                      return (
                        <button
                          key={index}
                          type="button"
                          onClick={() => toggleSize(sizeItem)}
                          className={`min-w-[48px] h-12 flex items-center justify-center text-sm font-medium rounded-md border cursor-pointer transition
                            ${
                              isSelected
                                ? 'bg-blue-600 border-blue-600 text-white shadow-md'
                                : 'bg-gray-900 border-gray-700 text-gray-300 hover:bg-blue-700 hover:border-blue-600'
                            }
                          `}
                          aria-pressed={isSelected}
                          aria-label={`Select size ${sizeItem}`}
                        >
                          {sizeItem}
                        </button>
                      );
                    })
                  ) : (
                    <p className="text-gray-500 italic">No sizes available</p>
                  )}
                </div>
              </div>

              {/* Add to Cart Button */}
              <button
                onClick={handleAddToCart}
                className="w-full bg-gradient-to-r from-blue-500 to-pink-500 hover:from-pink-600 hover:to-blue-600 text-white text-lg font-bold py-3 rounded-xl shadow-lg hover:scale-105 transition mt-6"
              >
                <FiShoppingBag className="inline-block mr-2 mb-1" />
                Add to Bag
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductModal;
