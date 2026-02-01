import React, { useState } from 'react';
import { FiMail, FiLock, FiEye, FiEyeOff } from 'react-icons/fi';
import axios from 'axios';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { backend_url } from '../src/App';



const LoginPage = ({ setToken }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const onsubmitHandler = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(`${backend_url}/api/user/admin`, {
        email,
        password,
      });

      if (response.data.success) {
        setToken(response.data.token);
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      console.error(error);
      toast.error(error.message);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-tr from-black via-zinc-900 to-black flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-zinc-950 border border-red-600 rounded-2xl shadow-[0_0_30px_rgba(255,0,0,0.3)] p-8 backdrop-blur-sm">
        <h2 className="text-4xl font-extrabold text-center mb-6 text-red-500 tracking-widest uppercase font-mono">
          Access Terminal
        </h2>

        <form onSubmit={onsubmitHandler} className="space-y-5">
          <div>
            <label className="block text-sm font-bold text-gray-300 mb-1">Email</label>
            <div className="relative">
              <FiMail className="absolute left-3 top-3 text-red-400" />
              <input
                onChange={(e) => setEmail(e.target.value)}
                value={email}
                type="email"
                name="email"
                placeholder="Email"
                required
                className="w-full pl-10 pr-3 py-2 rounded-md bg-zinc-900 text-white border border-zinc-700 focus:ring-2 focus:ring-red-600 transition"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-300 mb-1">Password</label>
            <div className="relative">
              <FiLock className="absolute left-3 top-3 text-red-400" />
              <input
                onChange={(e) => setPassword(e.target.value)}
                value={password}
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Password"
                required
                className="w-full pl-10 pr-10 py-2 rounded-md bg-zinc-900 text-white border border-zinc-700 focus:ring-2 focus:ring-red-600 transition"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-2.5 text-red-400 hover:text-red-300"
                tabIndex={-1}
              >
                {showPassword ? <FiEyeOff /> : <FiEye />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-md font-bold text-black bg-red-600 hover:bg-red-700 uppercase tracking-wide transition"
          >
            Enter System
          </button>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;
