import React, { useContext, useEffect, useState } from 'react';
import { FiStar } from 'react-icons/fi';
import { ShopContext } from '../Context/ShopContext';
import ProductModal from '../Components/ProductModal'; // Adjust the path if needed

const PopularPage = () => {
  const { products } = useContext(ShopContext);
  const [popularProducts, setPopularProducts] = useState([]);
  const [modalProduct, setModalProduct] = useState(null);

  useEffect(() => {
    if (products && products.length > 0) {
      const filtered = products.filter(item => item.popular);
      setPopularProducts(filtered);
    }
  }, [products]);

  const openModal = (product) => {
    setModalProduct(product);
  };

  const closeModal = () => {
    setModalProduct(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-zinc-900 via-black to-zinc-950 py-24 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h1 className="text-5xl font-extrabold tracking-widest uppercase">
            🛍 All Popular Products
          </h1>
          <p className="mt-4 text-lg text-gray-400 font-light">
            Explore every item making waves this season.
          </p>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10">
          {popularProducts.length === 0 ? (
            <p className="col-span-full text-center text-gray-400">No popular products available.</p>
          ) : (
            popularProducts.map((product) => (
              <div
                key={product._id || product.id}
                className="bg-white/5 backdrop-blur-md rounded-3xl p-5 shadow-xl border border-white/20 hover:shadow-pink-500/40 transition-transform duration-300 hover:scale-[1.07]"
              >
                <div
                  className="relative overflow-hidden rounded-2xl aspect-square group cursor-pointer"
                  onClick={() => openModal(product)}
                >
                  <img
                    src={product.image?.[0] || '/placeholder.png'}
                    alt={product.name}
                    className="w-full h-full object-cover absolute inset-0 transition-opacity duration-500 opacity-100 group-hover:opacity-0"
                  />
                  {product.image?.[1] && (
                    <img
                      src={product.image[1]}
                      alt={`${product.name} alternate`}
                      className="w-full h-full object-cover absolute inset-0 transition-opacity duration-500 opacity-0 group-hover:opacity-100"
                    />
                  )}
                </div>

                <div className="mt-6 space-y-3">
                  <div className="flex justify-between items-start">
                    <h3
                      className="text-xl font-semibold leading-tight tracking-wide hover:text-indigo-400 transition-colors cursor-pointer"
                      onClick={() => openModal(product)}
                    >
                      {product.name}
                    </h3>
                    <span className="text-xl font-bold text-indigo-400">Rs {product.price}</span>
                  </div>
                  <p className="text-sm text-gray-400 capitalize">{product.category}</p>

                  <div className="flex justify-between items-center mt-4">
                    <div className="flex items-center text-yellow-400 space-x-1">
                      <FiStar className="h-5 w-5" />
                      <span className="text-white font-medium">{product.rating ?? '4.5'}</span>
                    </div>
                    <div className="flex space-x-3">
                      {(product.colors || ['#000']).map((color) => (
                        <span
                          key={color}
                          className="w-5 h-5 rounded-full ring-1 ring-white/40 hover:ring-indigo-400 cursor-pointer transition"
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

        {/* Modal */}
        {modalProduct && (
          <ProductModal product={modalProduct} onClose={closeModal} />
        )}
      </div>
    </div>
  );
};

export default PopularPage;
