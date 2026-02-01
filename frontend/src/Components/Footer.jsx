import React from 'react';
import { FaFacebookF, FaInstagram, FaTwitter, FaPinterestP } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-black text-gray-300 px-6 py-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

        {/* About Section */}
        <div>
          <h3 className="text-red-700 font-extrabold uppercase tracking-widest mb-4 text-lg">
            About StyleNest
          </h3>
          <p className="text-gray-400 text-sm leading-relaxed">
            StyleNest is your go-to place for the freshest styles, latest trends, and exclusive offers. Dress sharp, live sharp.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-red-700 font-extrabold uppercase tracking-widest mb-4 text-lg">
            Quick Links
          </h3>
          <ul className="space-y-2 text-sm text-gray-400">
            <li><a href="/new" className="hover:text-red-700 transition">New</a></li>
            <li><a href="/shop" className="hover:text-red-700 transition">Shop</a></li>
            <li><a href="/returns" className="hover:text-red-700 transition">Returns</a></li>
            <li><a href="/about" className="hover:text-red-700 transition">About</a></li>
            <li><a href="/contact" className="hover:text-red-700 transition">Contact</a></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-red-700 font-extrabold uppercase tracking-widest mb-4 text-lg">
            Contact Us
          </h3>
          <p className="text-gray-400 text-sm mb-2">123 Fashion Ave, New York, NY 10001</p>
          <p className="text-gray-400 text-sm mb-2">Email: support@stylenest.com</p>
          <p className="text-gray-400 text-sm">Phone: (123) 456-7890</p>
        </div>

        {/* Newsletter */}
        <div>
          <h3 className="text-red-700 font-extrabold uppercase tracking-widest mb-4 text-lg">
            Stay Connected
          </h3>
          <p className="text-gray-400 text-sm mb-4">
            Subscribe for updates and special offers
          </p>
          <form className="flex flex-col sm:flex-row items-stretch sm:items-center w-full">
            <input
              type="email"
              placeholder="Your email"
              className="px-4 py-2 sm:rounded-l bg-black border border-red-700 text-gray-300 placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-red-700 w-full sm:w-auto"
              required
            />
            <button
              type="submit"
              className="mt-3 sm:mt-0 sm:rounded-r bg-red-700 hover:bg-red-800 px-4 py-2 text-white font-semibold uppercase tracking-wide w-full sm:w-auto transition"
            >
              Join
            </button>
          </form>

          <div className="flex justify-start sm:justify-center mt-5 space-x-5 text-red-700">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="hover:text-red-500 transition">
              <FaFacebookF size={20} />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="hover:text-red-500 transition">
              <FaInstagram size={20} />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter" className="hover:text-red-500 transition">
              <FaTwitter size={20} />
            </a>
            <a href="https://pinterest.com" target="_blank" rel="noopener noreferrer" aria-label="Pinterest" className="hover:text-red-500 transition">
              <FaPinterestP size={20} />
            </a>
          </div>
        </div>

      </div>

      <div className="mt-12 border-t border-gray-700 pt-6 text-center text-gray-600 text-xs sm:text-sm">
        &copy; {new Date().getFullYear()} StyleNest. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
