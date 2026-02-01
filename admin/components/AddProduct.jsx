import React, { useState } from 'react';
import axios from 'axios';
import upload_area from "../assets/upload_area.png";
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { backend_url } from '../src/App';  // Adjust import as needed

const AddProduct = ({ token }) => {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");
  const [popular, setPopular] = useState(false);
  const [sizes, setSizes] = useState([]);
  const [image1, setImage1] = useState(null);
  const [image2, setImage2] = useState(null);

  const handleSizeToggle = (size) => {
    setSizes(prev =>
      prev.includes(size) ? prev.filter(s => s !== size) : [...prev, size]
    );
  };

  const onSubmitHandler = async (e) => {
    e.preventDefault();

    // Validate at least one image is uploaded
    if (!image1 && !image2) {
      toast.error("Please upload at least one image.");
      return; // stop submission
    }

    try {
      const formData = new FormData();
      formData.append("name", name);
      formData.append("description", description);
      formData.append("price", price);
      formData.append("category", category);
      formData.append("popular", popular);
      formData.append("sizes", JSON.stringify(sizes));

      if (image1) formData.append("image1", image1);
      if (image2) formData.append("image2", image2);

      const response = await axios.post(
        backend_url + '/api/product/add',
        formData,
        {
          headers: {
            token
          }
        }
      );

      if (response.data.success) {
        toast.success(response.data.message);
        // Reset form
        setName("");
        setDescription("");
        setCategory("");
        setPopular(false);
        setSizes([]);
        setPrice("");
        setImage1(null);
        setImage2(null);
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      console.error(error);
      toast.error(error.message);
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-gradient-to-br from-gray-900 via-black to-gray-950 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 w-80 h-80 bg-black rounded-full border-4 border-blue-600 transform -translate-x-1/2 -translate-y-1/2 opacity-40 blur-xl z-0" />

      <form
        onSubmit={onSubmitHandler}
        className="relative z-10 w-full max-w-xl bg-gray-950 text-white shadow-2xl rounded-xl p-10 border-2 border-blue-600 space-y-6"
      >
        <h2 className="text-4xl font-extrabold text-blue-500 text-center tracking-wide uppercase">
          Add Product
        </h2>

        {/* Product Title */}
        <div>
          <label className="block mb-2 font-semibold text-gray-300">Product Title</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Type here..."
            className="w-full bg-gray-800 border border-blue-500 rounded-md px-4 py-3 text-lg placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-600"
            required
          />
        </div>

        {/* Description */}
        <div>
          <label className="block mb-2 font-semibold text-gray-300">Description</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Enter product description..."
            className="w-full bg-gray-800 border border-blue-500 rounded-md px-4 py-3 text-lg placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-600"
            required
          />
        </div>

        {/* Price */}
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="w-full sm:w-1/2">
            <label className="block mb-2 font-semibold text-gray-300">Price (Rs)</label>
            <input
              type="number"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              placeholder="Type here..."
              className="w-full bg-gray-800 border border-green-500 rounded-md px-4 py-3 text-lg placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-600"
              required
            />
          </div>
        </div>

        {/* Category */}
        <div>
          <label className="block mb-2 font-semibold text-gray-300">Category</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full bg-gray-800 border border-blue-500 rounded-md px-4 py-3 text-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
            required
          >
            <option value="">Select Category</option>
            <option value="hoodies">Hoodies</option>
            <option value="shoes">Shoes</option>
            <option value="jackets">Jackets</option>
            <option value="accessories">Accessories</option>
          </select>
        </div>

        {/* Sizes */}
        {(category === 'hoodies' || category === 'jackets') && (
          <div>
            <label className="block mb-2 font-semibold text-gray-300">Select Sizes</label>
            <div className="flex flex-wrap gap-3">
              {['S', 'M', 'L', 'XL', '2XL'].map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() => handleSizeToggle(size)}
                  className={`px-4 py-2 rounded-md border ${
                    sizes.includes(size) ? 'bg-blue-600' : 'bg-gray-800'
                  } text-white hover:bg-blue-700 transition`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>
        )}

        {category === 'shoes' && (
          <div>
            <label className="block mb-2 font-semibold text-gray-300">Select Sizes</label>
            <div className="flex flex-wrap gap-3">
              {[7, 8, 9, 10].map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() => handleSizeToggle(String(size))}
                  className={`px-4 py-2 rounded-md border ${
                    sizes.includes(String(size)) ? 'bg-blue-600' : 'bg-gray-800'
                  } text-white hover:bg-blue-700 transition`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Image Uploads */}
        <div className="grid grid-cols-2 gap-4">
          {[{ label: "Image 1", image: image1, setImage: setImage1 },
            { label: "Image 2", image: image2, setImage: setImage2 }].map(({ label, image, setImage }, i) => (
            <div key={i}>
              <label className="block mb-2 font-semibold text-gray-300">{label}</label>
              <label htmlFor={`file-input-${i}`} className="cursor-pointer inline-block">
                <img
                  src={image ? URL.createObjectURL(image) : upload_area}
                  alt="Upload Preview"
                  className="w-32 h-32 object-cover mt-2 rounded-md border border-dashed border-blue-500"
                />
              </label>
              <input
                type="file"
                accept="image/*"
                id={`file-input-${i}`}
                hidden
                onChange={(e) => setImage(e.target.files[0])}
                // removed required here to allow partial uploads
              />
            </div>
          ))}
        </div>

        {/* Popular Checkbox */}
        <div className="flex items-center gap-2 mt-4">
          <input
            type="checkbox"
            checked={popular}
            onChange={() => setPopular(!popular)}
            className="w-5 h-5 text-blue-600 bg-gray-800 border border-gray-600 rounded"
          />
          <label className="text-gray-300 font-medium">Mark as Popular</label>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-gradient-to-r from-blue-600 to-red-600 hover:from-red-700 hover:to-blue-700 text-white text-xl font-bold py-3 rounded-md shadow-md transition"
        >
          Add Product
        </button>
      </form>
    </div>
  );
};

export default AddProduct;
