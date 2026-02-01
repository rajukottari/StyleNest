import React, { useEffect, useState } from "react";
import ProductModal from "../Components/ProductModal"; // Adjust path if needed

const Hoodies = () => {
  const [hoodies, setHoodies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [modalProduct, setModalProduct] = useState(null);

  useEffect(() => {
    fetch("http://localhost:4000/api/product/list?category=hoodies")
      .then((res) => { 
        if (!res.ok) throw new Error("Failed to fetch hoodies");
        return res.json();
      })
      .then((data) => {
        setHoodies(data.products ?? []);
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
        Loading hoodies...
      </p>
    );

  if (error)
    return (
      <p className="text-center text-red-500 mt-20 text-lg">Error: {error}</p>
    );

  if (hoodies.length === 0)
    return (
      <p className="text-center text-gray-400 mt-20 text-lg">
        No hoodies found.
      </p>
    );

  return (
    <section className="py-24 bg-gradient-to-b from-gray-900 via-black to-gray-950 text-white min-h-screen">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
        {/* Header */}
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h2 className="text-5xl font-extrabold tracking-wider uppercase bg-gradient-to-r from-pink-500 via-purple-600 to-indigo-500 bg-clip-text text-transparent">
            Hoodies Collection
          </h2>
          <p className="mt-4 text-lg text-gray-400 font-light">
            Stay cozy and stylish with our exclusive hoodies.
          </p>
        </div>

        {/* Hoodies Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-12">
          {hoodies.map((item) => (
            <div
              key={item._id}
              className="bg-white/10 backdrop-blur-sm rounded-3xl p-6 shadow-lg border border-white/20 hover:shadow-pink-600/50 hover:scale-105 transition-transform duration-300 cursor-pointer"
              onClick={() => openModal(item)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  openModal(item);
                  e.preventDefault();
                }
              }}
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
                <h3 className="text-2xl font-semibold tracking-tight hover:text-pink-400 transition-colors">
                  {item.name}
                </h3>
                <p className="text-pink-400 font-extrabold text-xl">
                  Rs {typeof item.price === "number" ? item.price.toLocaleString() : item.price || "-"}
                </p>
                <p className="text-gray-400 capitalize tracking-wide text-sm">
                  {item.category}
                </p>
                <p className="text-gray-300 text-sm line-clamp-2 mt-2">
                  {item.description || "Comfortable and trendy hoodie."}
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

export default Hoodies;
