  import React, { useState, useContext, useRef, useEffect } from 'react';
  import { Link, useLocation, useNavigate } from 'react-router-dom';
  import {
    FiUser,
    FiShoppingBag,
    FiMenu,
    FiX,
    FiSearch,
  } from 'react-icons/fi';
  import { ShopContext } from '../Context/ShopContext';
  import SearchBar from './ShowSearch';  // make sure ShowSearch is your search bar component

  const navItems = [
    { name: 'Hoodies', path: '/hoodie' },
    { name: 'Shoes', path: '/shoe' },
    { name: 'Jackets', path: '/jacket' },
    { name: 'Accessories', path: '/accessories', showOn: 'md' },
    { name: 'About', path: '/about', showOn: 'lg' },
  ];

  const Header = () => {
    const {
      token,
      setToken,
      setShowSearch,
      getCartCount,
      showSearch,
    } = useContext(ShopContext);

    // <--- You were missing this useState declaration
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const navigate = useNavigate();
    const location = useLocation();

    const [dropdownOpen, setDropdownOpen] = useState(false);
    const dropdownRef = useRef(null);

    const isAuthenticated = !!token;

    const handleLogout = () => {
      localStorage.removeItem('token');
      setToken('');
      setDropdownOpen(false);
      navigate('/login');
    };

    useEffect(() => {
      const handleClickOutside = (event) => {
        if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
          setDropdownOpen(false);
        }
      };
      if (dropdownOpen) {
        document.addEventListener('mousedown', handleClickOutside);
      } else {
        document.removeEventListener('mousedown', handleClickOutside);
      }
      return () => {
        document.removeEventListener('mousedown', handleClickOutside);
      };
    }, [dropdownOpen]);

    return (
      <header className="bg-black sticky top-0 z-50 shadow-lg shadow-red-900/70">
        <div className="bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 text-white text-center py-1 text-xs sm:text-sm">
          Free shipping on orders over $50 | Use code: STYLENEST
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16 relative md:static">
            {/* Mobile menu button */}
            <button
              className="md:hidden text-red-700 z-10"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle Menu"
            >
              {isMenuOpen ? <FiX size={22} /> : <FiMenu size={22} />}
            </button>

            {/* Logo */}
            <Link
              to="/"
              className="absolute left-1/2 transform -translate-x-1/2 text-lg sm:text-xl font-extrabold text-red-700 uppercase tracking-widest md:hidden"
            >
              STYLENEST
            </Link>

            <Link
              to="/"
              className="hidden md:block text-2xl font-extrabold text-red-700 uppercase tracking-widest no-underline hover:text-red-500"
            >
              STYLENEST
            </Link>

            {/* Navigation */}
            <nav className="hidden md:flex justify-center flex-1">
              <div className="flex space-x-4 md:space-x-6 uppercase text-sm md:text-base tracking-wide">
                {navItems.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`text-gray-400 hover:text-red-600 font-semibold no-underline hover:underline underline-offset-4 decoration-red-600 decoration-2 ${
                      item.showOn === 'md'
                        ? 'hidden md:block'
                        : item.showOn === 'lg'
                        ? 'hidden lg:block'
                        : ''
                    }`}
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
            </nav>

            {/* Right Icons */}
            <div className="flex items-center space-x-4 sm:space-x-5 ml-auto text-sm relative">
              {/* Search toggle */}
              <button
                onClick={() => setShowSearch((prev) => !prev)}
                className="text-gray-400 hover:text-red-600 transition focus:outline-none"
                aria-label="Toggle Search"
              >
                <FiSearch className="h-5 w-5 sm:h-6 sm:w-6" />
              </button>

              {isAuthenticated ? (
                <div ref={dropdownRef} className="relative">
                  <button
                    onClick={() => setDropdownOpen((prev) => !prev)}
                    className="flex items-center space-x-1 text-gray-400 hover:text-red-600 font-semibold focus:outline-none"
                    aria-haspopup="true"
                    aria-expanded={dropdownOpen}
                  >
                    <FiUser className="h-5 w-5 sm:h-6 sm:w-6" />
                    <span className="hidden sm:inline cursor-pointer select-none">
                      User
                    </span>
                  </button>

                  {dropdownOpen && (
                    <div className="absolute right-0 mt-2 w-40 bg-black border border-red-700 rounded shadow-lg z-50">
                      <Link
                        to="/orders"
                        onClick={() => setDropdownOpen(false)}
                        className="block px-4 py-2 text-gray-400 hover:bg-red-700 hover:text-white font-semibold"
                      >
                        Orders
                      </Link>
                      <button
                        onClick={handleLogout}
                        className="block w-full text-left px-4 py-2 text-gray-400 hover:bg-red-700 hover:text-white font-semibold"
                      >
                        Logout
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  to="/login"
                  className="flex items-center space-x-1 text-gray-400 hover:text-red-600 font-semibold"
                >
                  <FiUser className="h-5 w-5 sm:h-6 sm:w-6" />
                  <span className="hidden sm:inline">Login</span>
                </Link>
              )}

              <Link
                to="/cart"
                className="relative text-gray-400 hover:text-red-600 transition"
                aria-label="View Cart"
              >
                <FiShoppingBag className="h-5 w-5 sm:h-6 sm:w-6" />
                <span className="absolute -top-2 -right-2 bg-red-700 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-bold">
                  {getCartCount()}
                </span>
              </Link>
            </div>
          </div>
        </div>

        {/* Render SearchBar inside header, below nav */}
        <SearchBar />

        {isMenuOpen && <MobileNavbar onClose={() => setIsMenuOpen(false)} />}
      </header>
      
    );
  };

  const MobileNavbar = ({ onClose }) => {
    const location = useLocation();

    const navItems = [
      { name: 'Hoodies', path: '/hoodie' },
      { name: 'Shoes', path: '/shoe' },
      { name: 'Jackets', path: '/jacket' },
      { name: 'Accessories', path: '/accessories' },
      { name: 'About', path: '/about' },
    ];

    return (
      <div className="md:hidden bg-black border-t border-red-900 px-4 py-3 shadow-lg shadow-red-900/50">
        {navItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            onClick={onClose}
            className={`block py-2 text-sm ${
              location.pathname === item.path
                ? 'text-red-700 font-bold underline decoration-red-700 decoration-2 underline-offset-4'
                : 'text-gray-400 hover:text-red-600'
            }`}
          >
            {item.name}
          </Link>
        ))}
      </div>
    );
  };

  export default Header;
