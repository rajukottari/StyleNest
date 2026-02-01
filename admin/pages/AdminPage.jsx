import React from 'react';
import SideBar from '../components/SideBar';
import { Route, Routes, Navigate } from 'react-router-dom';
import AddProduct from '../components/AddProduct';
import ListProduct from '../components/ListProduct';
import OrderProduct from '../components/OrderProduct';
import LoginPage from '../pages/LoginPage';
import Dashboard from '../components/Dashboard'; // ✅ Import Dashboard

const AdminPage = ({ token, handleSetToken }) => {
  return (
    <>
      {token === "" ? (
        <LoginPage setToken={handleSetToken} />
      ) : (
        <div className="lg:flex min-h-screen bg-gray-900">
          <SideBar />

          <div className="flex-1 p-4">
            <Routes>
              {/* ✅ Default route */}
              <Route path="/" element={<Navigate to="dashboard" replace />} />
              <Route path="dashboard" element={<Dashboard token={token} />} />
              <Route path="addproduct" element={<AddProduct token={token} />} />
              <Route path="listproduct" element={<ListProduct token={token} />} />
              <Route path="orderproduct" element={<OrderProduct token={token} />} />
            </Routes>
          </div>
        </div>
      )}
    </>
  );
};

export default AdminPage;
