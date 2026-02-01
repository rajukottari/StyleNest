import React, { useContext, useEffect, useState } from 'react';
import { FiMail, FiLock, FiUser, FiEye, FiEyeOff } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';
import { ShopContext } from '../Context/ShopContext';
import axios from 'axios';
import { toast } from 'react-toastify';

const LoginPage = () => {
  const { token, setToken, backendUrl } = useContext(ShopContext);
  const navigate = useNavigate();

  const [currState, setCurrState] = useState('Login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    try {
      if (currState === 'Sign Up') {
        const response = await axios.post(`${backendUrl}/api/user/register`, {
          name,
          email,
          password,
        });

        if (response.data.success) {
          setToken(response.data.token);
          localStorage.setItem('token', response.data.token);
          toast.success('Registration successful');
        } else {
          toast.error(response.data.message);
        }
      } else {
        const response = await axios.post(`${backendUrl}/api/user/login`, {
          email,
          password,
        });

        if (response.data.success) {
          setToken(response.data.token);
          localStorage.setItem('auth-token', response.data.token);
          toast.success('Login successful');
        } else {
          toast.error(response.data.message);
        }
      }
    } catch (error) {
      console.error(error);
      toast.error(error?.response?.data?.message || 'Something went wrong');
    }
  };

  useEffect(() => {
    if (token) {
      navigate('/');
    }
  }, [token, navigate]);

  return (
    <div className="min-h-screen bg-gradient-to-tr from-black via-zinc-900 to-black flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-zinc-950 border border-red-600 rounded-2xl shadow-[0_0_30px_rgba(255,0,0,0.3)] p-8 backdrop-blur-sm">
        <h2 className="text-4xl font-extrabold text-center mb-6 text-red-500 tracking-widest uppercase font-mono">
          {currState === 'Login' ? 'Access Terminal' : 'Create Identity'}
        </h2>

        <form onSubmit={onSubmitHandler} className="space-y-5">
          {currState === 'Sign Up' && (
            <div>
              <label className="block text-sm font-bold text-gray-300 mb-1">Username</label>
              <div className="relative">
                <FiUser className="absolute left-3 top-3 text-red-400" />
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Choose a username"
                  required
                  className="w-full pl-10 pr-3 py-2 rounded-md bg-zinc-900 text-white border border-zinc-700 focus:ring-2 focus:ring-red-600 transition"
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-sm font-bold text-gray-300 mb-1">Email</label>
            <div className="relative">
              <FiMail className="absolute left-3 top-3 text-red-400" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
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
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
                required
                className="w-full pl-10 pr-10 py-2 rounded-md bg-zinc-900 text-white border border-zinc-700 focus:ring-2 focus:ring-red-600 transition"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-2.5 text-red-400 hover:text-red-300"
              >
                {showPassword ? <FiEyeOff /> : <FiEye />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-md font-bold text-black bg-red-600 hover:bg-red-700 uppercase tracking-wide transition"
          >
            {currState === 'Login' ? 'Enter System' : 'Create Account'}
          </button>
        </form>

        <div className="mt-6 text-center text-gray-400">
          {currState === 'Login' ? (
            <>
              Don't have access?{' '}
              <button
                onClick={() => setCurrState('Sign Up')}
                className="text-red-400 font-bold hover:underline"
              >
                Register
              </button>
            </>
          ) : (
            <>
              Already registered?{' '}
              <button
                onClick={() => setCurrState('Login')}
                className="text-red-400 font-bold hover:underline"
              >
                Log In
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
