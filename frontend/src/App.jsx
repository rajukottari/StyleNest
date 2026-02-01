import { Routes, Route } from 'react-router-dom';
import React from 'react';
import LoginPage from './Pages/LoginPage';
import { ToastContainer } from 'react-toastify';

import Homepage from './pages/Homepage';
import About from './Pages/About';
import ProductDetail from './Components/ProductModal';
import Cart from './Components/Cart';
import Layout from './Layout';
import Hoodies from './Pages/Hoodies';
import Accessories from './Pages/Accessories';
import Shoes from './Pages/Shoes';
import Jacket from './Pages/Jacket';
import Checkout from './Components/Checkout';
import OrderDetails from './Components/OrderDetails';
import ShopCollection from './Pages/ShopCollection';
import PopularPage from './Pages/PopularPage';
import NewPage from './Pages/NewPage';
import Verify from './Pages/Verify';

export default function App() {
  return (
    <>
      <ToastContainer />
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Homepage />} />
          <Route path="/hoodie" element={<Hoodies />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/shoe" element={<Shoes />} />
          <Route path="/jacket" element={<Jacket />} />
          <Route path="about" element={<About />} />
          <Route path="/accessories" element={<Accessories />} />
          <Route path="login" element={<LoginPage />} />
          <Route path="cart" element={<Cart />} />
          <Route path="/ShopData" element={<ShopCollection />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/orders" element={<OrderDetails />} />
          <Route path="/popular" element={<PopularPage />} />
          <Route path="/new" element={<NewPage />} />
          <Route path="/verify" element={<Verify />} />


        </Route>
      </Routes>
    </>
  );
}
