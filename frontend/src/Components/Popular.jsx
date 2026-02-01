import React, { useContext, useState, useEffect, useRef } from 'react';
import { FiStar } from 'react-icons/fi';
import { ShopContext } from '../Context/ShopContext';
import ProductModal from './ProductModal';

const Popular = () => {
  const { products } = useContext(ShopContext);
  const [popularProducts, setPopularProducts] = useState([]);
  const [modalProduct, setModalProduct] = useState(null);
  const scrollRef = useRef(null);
  const [scrollDirection, setScrollDirection] = useState('left');

  // Customize auto-scroll speed here (milliseconds)
  const AUTO_SCROLL_INTERVAL = 3500;

  useEffect(() => {
    if (products?.length > 0) {
      const filtered = products.filter((item) => item.popular);
      setPopularProducts(filtered);
    }
  }, [products]);

  useEffect(() => {
    const interval = setInterval(() => {
      handleAutoScroll();
    }, AUTO_SCROLL_INTERVAL);

    return () => clearInterval(interval);
  }, [popularProducts, scrollDirection]);

  const handleAutoScroll = () => {
    const el = scrollRef.current;
    if (!el) return;

    const maxScrollLeft = el.scrollWidth - el.clientWidth;
    if (scrollDirection === 'left') {
      if (el.scrollLeft < maxScrollLeft - 5) {
        el.scrollBy({ left: 300, behavior: 'smooth' });
      } else {
        setScrollDirection('right');
      }
    } else {
      if (el.scrollLeft > 0) {
        el.scrollBy({ left: -300, behavior: 'smooth' });
      } else {
        setScrollDirection('left');
      }
    }
  };

  const openModal = (product) => setModalProduct(product);
  const closeModal = () => setModalProduct(null);

  return (
    <section className="py-24 bg-gradient-to-b from-zinc-900 via-black to-zinc-950 text-white select-none">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10">

        {/* Header */}
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h2 className="text-4xl font-extrabold tracking-widest uppercase text-white drop-shadow-lg">
            🔥 Trending Now
          </h2>
          <p className="mt-4 text-lg text-gray-400 font-light">
            Discover this season's boldest styles for boys who lead, not follow.
          </p>
        </div>

        {/* Carousel Container with scrollbar hidden */}
        <div
          ref={scrollRef}
          className="flex overflow-x-auto space-x-8 px-4 py-6 scroll-smooth snap-x hide-scrollbar"
          style={{ direction: 'rtl' }}
        >
          {popularProducts.map((product) => (
            <div
              key={product._id || product.id}
              className="min-w-[280px] max-w-[280px] bg-gradient-to-tr from-zinc-800/70 to-black/60 backdrop-blur-md rounded-3xl p-5 shadow-lg border border-indigo-600/40 hover:shadow-indigo-500/75 transition-transform duration-300 hover:scale-[1.08] snap-start cursor-pointer"
              style={{ direction: 'ltr' }}
              onClick={() => openModal(product)}
            >
              <div className="relative overflow-hidden rounded-2xl aspect-square shadow-inner shadow-black/50 group">
                {/* Image 1 */}
                <img
                  src={product.image?.[0] || '/placeholder.png'}
                  alt={product.name}
                  className="w-full h-full object-cover rounded-2xl absolute inset-0 transition-opacity duration-500 opacity-100 group-hover:opacity-0"
                />
                {/* Image 2 on hover with fallback to image 1 */}
                <img
                  src={product.image?.[1] || product.image?.[0] || '/placeholder.png'}
                  alt={`${product.name} alternate`}
                  className="w-full h-full object-cover rounded-2xl absolute inset-0 transition-opacity duration-500 opacity-0 group-hover:opacity-100"
                />
                {/* Gradient overlay for text readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent rounded-2xl pointer-events-none" />
              </div>

              {/* Product Info */}
              <div className="mt-5 space-y-2">
                <div className="flex justify-between items-center">
                  <h3 className="text-xl font-semibold text-white truncate" title={product.name}>
                    {product.name}
                  </h3>
                  <span className="text-lg font-bold text-indigo-400">Rs {product.price}</span>
                </div>
                <p className="text-sm text-gray-400 capitalize tracking-wide">{product.category}</p>

                <div className="flex justify-between items-center mt-3">
                  <div className="flex items-center text-yellow-400 space-x-1">
                    <FiStar className="h-5 w-5" />
                    <span className="text-white font-medium">{product.rating ?? '4.5'}</span>
                  </div>
                  <div className="flex space-x-3">
                    {(product.colors || ['#000']).map((color) => (
                      <span
                        key={color}
                        className="w-5 h-5 rounded-full ring-1 ring-white/30 hover:ring-indigo-400 transition cursor-pointer"
                        style={{ backgroundColor: color }}
                        title={color}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Popular Items Button */}
        <div className="mt-16 text-center">
          <button
            onClick={() => window.location.href = "/popular"}
            className="inline-flex items-center px-12 py-4 font-semibold rounded-full bg-gradient-to-r from-indigo-500 via-purple-600 to-pink-500 text-white hover:brightness-110 shadow-lg transition-all"
          >
            View All Popular Items
          </button>
        </div>
      </div>

      {/* Product Modal */}
      {modalProduct && <ProductModal product={modalProduct} onClose={closeModal} />}
    </section>
  );
};

export default Popular;
