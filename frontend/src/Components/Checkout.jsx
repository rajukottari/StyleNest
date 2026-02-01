import React, { useContext, useState } from 'react';
import { ShopContext } from '../Context/ShopContext';
import axios from 'axios';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import { useMutation } from '@tanstack/react-query';

const Checkout = () => {
  const navigate = useNavigate();
  const {
    cartItems,
    setCartItems,
    getCartAmount,
    products,
    delivery_charges = 500, // fallback if undefined
    backendUrl,
    token,
  } = useContext(ShopContext);

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    street: '',
    city: '',
    zipcode: '',
    country: 'Nepal',
    phone: '',
  });

  // Payment method state (default COD)
  const [paymentMethod, setPaymentMethod] = useState('cod');

  // Calculate order summary safely
  const orderSummary = React.useMemo(() => {
    let items = [];
    let subtotal = 0;

    for (const productId in cartItems) {
      for (const size in cartItems[productId]) {
        const quantity = cartItems[productId][size];
        if (quantity > 0) {
          const product = products.find(p => p._id === productId);
          if (product) {
            const total = product.price * quantity;
            subtotal += total;
            items.push({
              name: product.title,
              size,
              quantity,
              total,
            });
          }
        }
      }
    }

    const delivery = typeof delivery_charges === 'number' ? delivery_charges : 0;
    const total = subtotal + delivery;

    return {
      items,
      subtotal,
      delivery,
      total,
    };
  }, [cartItems, products, delivery_charges]);

  const resetCart = () => {
    setCartItems({});
  };

  // Mutation for Cash on Delivery
  const placeOrderMutation = useMutation({
    mutationFn: (orderData) =>
      axios.post(`${backendUrl}/api/order/place`, orderData, {
        headers: { token },
      }),
    onSuccess: (res) => {
      if (res.data.success) {
        resetCart();
        toast.success('Order placed successfully!');
        navigate('/orders');
      } else {
        toast.error(res.data.message);
      }
    },
    onError: (error) => {
      toast.error(error.message || 'Something went wrong');
    },
  });

  // Mutation for Stripe payment
  const stripeOrderMutation = useMutation({
    mutationFn: (orderData) =>
      axios.post(`${backendUrl}/api/order/stripe`, orderData, {
        headers: { token },
      }),
    onSuccess: (res) => {
      if (res.data.success) {
        window.location.replace(res.data.session_url);
      } else {
        toast.error(res.data.message);
      }
    },
    onError: (error) => {
      toast.error(error.message || 'Stripe payment failed');
    },
  });

  const onChangeHandler = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const onSubmitHandler = async (e) => {
    e.preventDefault();

    try {
      const orderItems = [];

      for (const items in cartItems) {
        for (const item in cartItems[items]) {
          if (cartItems[items][item] > 0) {
            const itemInfo = structuredClone(
              products.find((product) => product._id === items)
            );

            if (itemInfo) {
              itemInfo.size = item;
              itemInfo.quantity = cartItems[items][item];
              orderItems.push(itemInfo);
            }
          }
        }
      }

      let orderData = {
        address: formData,
        items: orderItems,
        amount: getCartAmount() + delivery_charges,
      };

      switch (paymentMethod) {
        case 'cod':
          const res = await axios.post(
            backendUrl + '/api/order/place',
            orderData,
            { headers: { token } }
          );
          if (res.data.success) {
            setCartItems({});
            navigate('/orders');
          } else {
            toast.error(res.data.message);
          }
          break;

        case 'stripe':
          const responseStripe = await axios.post(
            backendUrl + '/api/order/stripe',
            orderData,
            { headers: { token } }
          );

          if (responseStripe.data.success) {
            const { session_url } = responseStripe.data;
            window.location.replace(session_url);
          } else {
            toast.error(responseStripe.data.message);
          }
          break;

        default:
          break;
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    }
  };

  return (
    <form
      onSubmit={onSubmitHandler}
      className="min-h-screen bg-black text-white p-6 max-w-6xl mx-auto"
    >
      <h1 className="text-4xl font-bold mb-10">Checkout</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* LEFT — DELIVERY FORM */}
        <div>
          <h2 className="text-2xl font-semibold mb-6">Delivery Information</h2>
          <div className="space-y-4">
            <input
              type="text"
              name="country"
              value={formData.country}
              disabled
              className="w-full p-3 rounded bg-gray-900 border border-gray-700"
            />
            <div className="grid grid-cols-2 gap-4">
              <input
                type="text"
                name="firstName"
                value={formData.firstName}
                placeholder="First Name"
                onChange={onChangeHandler}
                required
                className="w-full p-3 rounded bg-gray-900 border border-gray-700"
              />
              <input
                type="text"
                name="lastName"
                value={formData.lastName}
                placeholder="Last Name"
                onChange={onChangeHandler}
                required
                className="w-full p-3 rounded bg-gray-900 border border-gray-700"
              />
            </div>
            <input
              type="email"
              name="email"
              value={formData.email}
              placeholder="Email"
              onChange={onChangeHandler}
              required
              className="w-full p-3 rounded bg-gray-900 border border-gray-700"
            />
            <input
              type="text"
              name="street"
              value={formData.street}
              placeholder="Street Address"
              onChange={onChangeHandler}
              required
              className="w-full p-3 rounded bg-gray-900 border border-gray-700"
            />
            <div className="grid grid-cols-2 gap-4">
              <input
                type="text"
                name="city"
                value={formData.city}
                placeholder="City"
                onChange={onChangeHandler}
                required
                className="w-full p-3 rounded bg-gray-900 border border-gray-700"
              />
              <input
                type="text"
                name="zipcode"
                value={formData.zipcode}
                placeholder="Zip Code"
                onChange={onChangeHandler}
                required
                className="w-full p-3 rounded bg-gray-900 border border-gray-700"
              />
            </div>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              placeholder="Phone"
              onChange={onChangeHandler}
              required
              className="w-full p-3 rounded bg-gray-900 border border-gray-700"
            />
          </div>
        </div>

        {/* RIGHT — ORDER SUMMARY */}
        <div className="flex flex-col justify-between h-full">
          <div className="bg-gray-900 p-6 rounded-lg shadow-lg border border-gray-700">
            <h2 className="text-2xl font-bold mb-6 border-b border-gray-700 pb-3">
              Order Summary
            </h2>

            <ul className="space-y-3 text-lg font-medium">
              {orderSummary.items.length === 0 ? (
                <p>Your cart is empty.</p>
              ) : (
                orderSummary.items.map((item, index) => (
                  <li key={index} className="flex justify-between">
                    <span>
                      {item.name} ({item.size}) x {item.quantity}
                    </span>
                    <span>₨{item.total}</span>
                  </li>
                ))
              )}
            </ul>

            <div className="mt-6 text-lg text-gray-300 space-y-2 border-t border-gray-700 pt-4">
              <div className="flex justify-between">
                <span>Subtotal:</span>
                <span>₨{orderSummary.subtotal}</span>
              </div>
              <div className="flex justify-between">
                <span>Delivery:</span>
                <span>₨{orderSummary.delivery}</span>
              </div>
              <div className="flex justify-between text-2xl font-bold text-white pt-3">
                <span>Total:</span>
                <span>₨{orderSummary.total}</span>
              </div>
            </div>

            {/* Payment method toggle buttons */}
            <div className="flex gap-3 flex-col lg:flex-row mt-6">
              <div
                onClick={() => setPaymentMethod('stripe')}
                className={`flex items-center gap-3 border p-2 px-3 cursor-pointer ${
                  paymentMethod === 'stripe' ? 'border-green-400' : 'border-gray-700'
                }`}
              >
                <p
                  className={`min-w-3.5 h-3.5 border rounded-full ${
                    paymentMethod === 'stripe' ? 'bg-green-400' : ''
                  }`}
                ></p>
                {/* <img src={assets.stripe_logo} className="h-5 mx-4" alt="Stripe" /> */}
                <span>Stripe</span>
              </div>
              <div
                onClick={() => setPaymentMethod('cod')}
                className={`flex items-center gap-3 border p-2 px-3 cursor-pointer ${
                  paymentMethod === 'cod' ? 'border-green-400' : 'border-gray-700'
                }`}
              >
                <p
                  className={`min-w-3.5 h-3.5 border rounded-full ${
                    paymentMethod === 'cod' ? 'bg-green-400' : ''
                  }`}
                ></p>
                <p className="text-gray-500 text-sm font-medium mx-4">
                  CASH ON DELIVERY
                </p>
              </div>
            </div>

            {/* Back to Cart */}
            <button
              type="button"
              onClick={() => navigate('/cart')}
              className="mt-4 w-full py-3 rounded bg-gray-800 text-white font-semibold hover:bg-gray-700 transition"
            >
              ← Back to Cart
            </button>

            {/* Place Order Button */}
            <button
              type="submit"
              disabled={placeOrderMutation.isLoading || stripeOrderMutation.isLoading}
              className="mt-6 w-full py-3 rounded bg-gradient-to-r from-pink-600 via-purple-700 to-indigo-600 text-lg font-bold hover:from-indigo-500 hover:to-pink-500 transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {placeOrderMutation.isLoading || stripeOrderMutation.isLoading
                ? 'Processing...'
                : 'Place Order'}
            </button>
          </div>
        </div>
      </div>
    </form>
  );
};

export default Checkout;
