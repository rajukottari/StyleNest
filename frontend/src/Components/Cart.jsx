import React, { useContext, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShopContext } from '../Context/ShopContext';

const QtyInput = ({ value, onChange }) => (
  <div className="inline-flex items-center border border-gray-600 rounded-md overflow-hidden">
    <button
      onClick={() => onChange(Math.max(1, value - 1))}
      className="px-3 py-1 bg-gray-800 text-white hover:bg-gray-700 transition"
      disabled={value <= 1}
    >
      -
    </button>
    <input
      type="number"
      min="1"
      value={value}
      onChange={(e) => {
        const val = Math.max(1, Number(e.target.value));
        onChange(val);
      }}
      className="w-12 text-center bg-black text-white focus:outline-none"
    />
    <button
      onClick={() => onChange(value + 1)}
      className="px-3 py-1 bg-gray-800 text-white hover:bg-gray-700 transition"
    >
      +
    </button>
  </div>
);

const Cart = () => {
  const navigate = useNavigate();
  const {
    getCartCount,
    products,
    cartItems,
    removeCartItem,
    token,
  } = useContext(ShopContext);

  const [cartData, setCartData] = useState([]);
  const [totalPrice, setTotalPrice] = useState(0);
  const deliveryCharge = 100;

  useEffect(() => {
    const tempData = [];
    for (const itemId in cartItems) {
      for (const size in cartItems[itemId]) {
        if (cartItems[itemId][size] > 0) {
          const product = products.find((p) => p._id === itemId);
          if (product) {
            const quantity = cartItems[itemId][size];
            const unitPrice = product.new_price ?? product.price ?? 0;
            tempData.push({
              ...product,
              size,
              quantity,
              total: quantity * unitPrice,
            });
          }
        }
      }
    }
    setCartData(tempData);
  }, [cartItems, products]);

  useEffect(() => {
    const total = cartData.reduce((acc, item) => acc + item.quantity * (item.new_price ?? item.price ?? 0), 0);
    setTotalPrice(total);
  }, [cartData]);

  const updateQuantity = (itemIndex, newQty) => {
    const updatedData = [...cartData];
    updatedData[itemIndex].quantity = newQty;
    updatedData[itemIndex].total = newQty * (updatedData[itemIndex].new_price ?? updatedData[itemIndex].price ?? 0);
    setCartData(updatedData);
  };

  const removeItem = (itemIndex) => {
    const item = cartData[itemIndex];
    removeCartItem(item._id, item.size);
  };

  const grandTotal = totalPrice + deliveryCharge;

  return (
    <section className="py-20 px-4 bg-black text-white min-h-screen">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2">
          <h2 className="text-3xl font-bold mb-10">
            🛒 <strong>Shipping {getCartCount()} items</strong>
          </h2>

          {cartData.length === 0 ? (
            <p className="text-gray-400">Your cart is empty.</p>
          ) : (
            <div className="space-y-6">
              {cartData.map((item, index) => (
                <div
                  key={`${item._id}-${item.size}`}
                  className="flex items-center space-x-6 p-4 bg-white/5 rounded-lg shadow-md border border-white/10"
                >
                  <img
                    src={Array.isArray(item.image) ? item.image[0] : item.image}
                    alt={item.name}
                    className="w-20 h-20 rounded object-cover"
                  />
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold">{item.name}</h3>
                    <p className="text-sm text-gray-400 italic mb-1">
                      Size: {item.size.toUpperCase()}
                    </p>
                    <p className="text-sm text-gray-400 italic mb-1">
                      Category: {item.category ?? 'N/A'}
                    </p>
                    <p className="text-gray-400">
                      Rs {item.new_price ?? item.price ?? 'N/A'}
                    </p>
                    <div className="mt-2 flex items-center space-x-2">
                      <label htmlFor={`qty-${index}`} className="text-sm">
                        Qty:
                      </label>
                      <QtyInput
                        value={item.quantity ?? 1}
                        onChange={(val) => updateQuantity(index, val)}
                      />
                    </div>
                  </div>
                  <button
                    onClick={() => removeItem(index)}
                    className="text-red-500 font-bold hover:text-red-700 text-3xl"
                  >
                    &times;
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="flex flex-col items-end space-y-4">
          <aside className="bg-gray-900/80 rounded-xl p-6 shadow-lg border border-white/10 backdrop-blur-sm w-full max-w-sm">
            <div className="mb-8">
              <h3 className="text-2xl font-semibold mb-6">Cart Totals</h3>
              <div className="space-y-4 text-sm text-gray-300">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>₨{totalPrice.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Delivery</span>
                  <span>₨{deliveryCharge.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="italic text-gray-400 items-center">
                    Delivery from all over Nepal
                  </span>
                </div>
                <hr className="border-gray-700 my-4" />
                <div className="flex justify-between text-lg font-bold text-white">
                  <span>Total</span>
                  <span>₨{grandTotal.toFixed(2)}</span>
                </div>
              </div>
            </div>

            <button
              type="button"
              className="w-full bg-gradient-to-r from-pink-600 via-purple-700 to-indigo-600 font-semibold rounded-xl py-3 text-white shadow-md hover:from-indigo-500 hover:to-pink-500 transition"
              onClick={() => {
                if (cartData.length === 0) {
                  alert('Shipping is empty!');
                } else if (!token) {
                  alert('Please login first!');
                  navigate('/login');
                } else {
                  navigate('/checkout');
                }
              }}
            >
              Proceed to Checkout
            </button>
          </aside>
        </div>
      </div>
    </section>
  );
};

export default Cart;
