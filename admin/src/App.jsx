import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import AdminPage from '../pages/AdminPage';
import LoginPage from '../pages/LoginPage';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';


export const backend_url = import.meta.env.VITE_BACKEND_URL;
export const currency="Rs";

const App = () => {
  const [token, setToken] = useState(() => localStorage.getItem('admin-token') || '');

  const handleSetToken = (token) => {
    setToken(token);
    localStorage.setItem('admin-token', token);
  };

  return (
    <>
      {token === "" ? (
        <LoginPage setToken={handleSetToken} />
      ) : (
        <div className="min-h-screen bg-black text-white flex flex-col">
          <Navbar token={token} setToken={handleSetToken} />
          <main className="flex-grow p-6 overflow-y-auto">
            <AdminPage token={token} handleSetToken={handleSetToken} />
          </main>
        </div>
      )}
       <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="colored"
      />
    </>
  );
};

export default App;
