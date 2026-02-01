import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom"; // <-- import useNavigate

export default function Navbar({ token, setToken }) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const navigate = useNavigate(); // <-- initialize navigator

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <nav className="bg-black text-white flex items-center justify-between px-8 py-4 shadow-lg border-b-4 border-red-600">
      {/* Left: Brand */}
      <div
        onClick={() => navigate("/dashboard")}
        className="text-3xl font-extrabold tracking-wide select-none cursor-pointer text-red-600 uppercase drop-shadow-lg"
      >
        StylENest
      </div>

      {/* Center: Admin Panel */}
      <div className="text-xl font-bold tracking-wider select-none text-gray-300 uppercase">
        Admin Panel
      </div>

      {/* Right: Profile Dropdown */}
      <div className="relative" ref={dropdownRef}>
        <button
          onClick={() => setDropdownOpen(!dropdownOpen)}
          className="flex items-center space-x-3 focus:outline-none focus:ring-2 focus:ring-red-600 rounded"
          aria-haspopup="true"
          aria-expanded={dropdownOpen}
        >
          <img
            src="https://i.pravatar.cc/40"
            alt="User Avatar"
            className="w-10 h-10 rounded-full border-2 border-red-600 shadow-md"
          />
          <span className="hidden sm:inline text-white font-semibold select-none tracking-wide">
            Hi, Admin
          </span>
          <svg
            className={`w-5 h-5 text-red-600 transition-transform duration-200 ${
              dropdownOpen ? "rotate-180" : "rotate-0"
            }`}
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </button>

        {dropdownOpen && (
          <div className="absolute right-0 mt-3 w-44 bg-gray-900 rounded-lg shadow-xl ring-1 ring-black ring-opacity-75 z-20">
            <a
              href="#profile"
              className="block px-4 py-3 hover:bg-red-700 transition-colors font-semibold text-red-500"
              onClick={() => setDropdownOpen(false)}
            >
              Profile
            </a>
            <a
              href="#settings"
              className="block px-4 py-3 hover:bg-red-700 transition-colors font-semibold text-red-500"
              onClick={() => setDropdownOpen(false)}
            >
              Settings
            </a>
            {token && (
              <button
                onClick={() => {
                  setDropdownOpen(false);
                  alert("Logging out...");
                  setToken("");
                }}
                className="w-full text-left px-4 py-3 hover:bg-red-800 text-red-600 font-bold transition-colors"
              >
                Logout
              </button>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}
