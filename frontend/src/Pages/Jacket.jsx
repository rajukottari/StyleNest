import React, { useEffect, useState } from "react";
import ProductModal from "../Components/ProductModal"; // Adjust path if needed

const Jacket = () => {
  const [jackets, setJackets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [modalProduct, setModalProduct] = useState(null);

  useEffect(() => {
    fetch("http://localhost:4000/api/product/list?category=jackets")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch jackets");
        return res.json();
      })
      .then((data) => {
        setJackets(data.products ?? []);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  const openModal = (product) => setModalProduct(product);
  const closeModal = () => setModalProduct(null);

  if (loading)
    return (
      <p className="text-center text-gray-400 mt-20 text-lg animate-pulse">
        Loading jackets...
      </p>
    );
  if (error)
    return (
      <p className="text-center text-red-500 mt-20 text-lg">Error: {error}</p>
    );
  if (jackets.length === 0)
    return (
      <p className="text-center text-gray-400 mt-20 text-lg">No jackets found.</p>
    );

  return (
    <section className="py-24 bg-gradient-to-b from-gray-900 via-black to-gray-950 text-white min-h-screen">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
        {/* Header */}
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h2 className="text-5xl font-extrabold tracking-wider uppercase text-gradient bg-gradient-to-r from-indigo-400 to-purple-600 bg-clip-text text-transparent">
            Jackets Collection
          </h2>
          <p className="mt-4 text-lg text-gray-400 font-light">
            Keep warm & stylish with our premium jackets.
          </p>
        </div>

        {/* Jacket Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-12">
          {jackets.map((item) => (
            <div
              key={item._id}
              className="bg-white/10 backdrop-blur-sm rounded-3xl p-6 shadow-lg border border-white/20 hover:shadow-indigo-600/50 hover:scale-105 transition-transform duration-300 cursor-pointer"
              onClick={() => openModal(item)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => (e.key === "Enter" ? openModal(item) : null)}
            >
              {/* Image */}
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



              {/* Info */}
              <div className="mt-5 space-y-2">
                <h3 className="text-2xl font-semibold tracking-tight hover:text-indigo-400 transition-colors">
                  {item.name}
                </h3>
                <p className="text-indigo-400 font-extrabold text-xl">
                  Rs {item.price.toLocaleString()}
                </p>
                <p className="text-gray-400 capitalize tracking-wide text-sm">
                  {item.category}
                </p>
                <p className="text-gray-300 text-sm line-clamp-2 mt-2">
                  {item.description || "Stylish and comfortable jacket for every occasion."}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal */}
      {modalProduct && (
        <ProductModal product={modalProduct} onClose={closeModal} />
      )}
    </section>
  );
};

export default Jacket;
