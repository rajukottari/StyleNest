import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { backend_url } from '../src/App';
import { FiBox, FiShoppingCart } from 'react-icons/fi';

const Dashboard = ({ token }) => {
  const [productCount, setProductCount] = useState(0);
  const [orderCount, setOrderCount] = useState(0);
  const [loading, setLoading] = useState(true);

  const fetchCounts = async () => {
    if (!token) return;

    setLoading(true);
    try {
      // Fetch Products
      const productsRes = await axios.get(`${backend_url}/api/product/list`);
      if (productsRes.data.success) {
        setProductCount(productsRes.data.products.length);
      }

      // Fetch Orders
      const ordersRes = await axios.post(`${backend_url}/api/order/list`, {}, {
        headers: { token },
      });
      if (ordersRes.data.success) {
        setOrderCount(ordersRes.data.orders.length);
      }
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchCounts();
  }, [token]);

  return (
    <div className="min-h-screen bg-gray-900 text-white px-6 py-10">
      <h2 className="text-3xl font-extrabold text-blue-400 mb-10 uppercase tracking-wider text-center">
        🔥 Admin Dashboard
      </h2>

      {loading ? (
        <p className="text-center text-blue-200 text-lg">Loading stats...</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Products Box */}
          <div className="bg-gray-800 p-6 rounded-2xl shadow-xl border-2 border-blue-500 hover:shadow-blue-500/50 transition-all">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="text-lg font-semibold text-blue-300">Total Products</h4>
                <p className="text-4xl font-extrabold mt-2 text-white">{productCount}</p>
              </div>
              <FiBox className="text-5xl text-blue-400" />
            </div>
          </div>

          {/* Orders Box */}
          <div className="bg-gray-800 p-6 rounded-2xl shadow-xl border-2 border-green-500 hover:shadow-green-500/50 transition-all">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="text-lg font-semibold text-green-300">Total Orders</h4>
                <p className="text-4xl font-extrabold mt-2 text-white">{orderCount}</p>
              </div>
              <FiShoppingCart className="text-5xl text-green-400" />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
