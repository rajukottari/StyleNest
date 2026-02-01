import React from 'react';
import { NavLink } from 'react-router-dom';
import { PlusCircle, ListOrdered } from 'lucide-react';

const SideBar = (token,setToken) => {
  return (
    <div className="bg-red-700 text-white shadow-lg 
                    lg:min-h-screen lg:w-64 w-full">

      {/* Mobile view: horizontal top bar */}
      <div className="flex lg:hidden justify-center items-center gap-6 py-4">
        <NavLink
          to="/addproduct"
          className={({ isActive }) =>
            `flex items-center gap-2 px-4 py-2 rounded-lg text-lg font-bold transition ${
              isActive
                ? 'bg-white text-red-700 shadow-md'
                : 'hover:bg-red-600'
            }`
          }
        >
          <PlusCircle className="w-5 h-5" />
          Add Product
        </NavLink>
        <NavLink
          to="/listproduct"
          className={({ isActive }) =>
            `flex items-center gap-2 px-4 py-2 rounded-lg text-lg font-bold transition ${
              isActive
                ? 'bg-white text-red-700 shadow-md'
                : 'hover:bg-red-600'
            }`
          }
        >
          <ListOrdered className="w-5 h-5" />
          List Products
        </NavLink>
          <NavLink
          to="/orderproduct"
          className={({ isActive }) =>
            `flex items-center gap-2 px-4 py-2 rounded-lg text-lg font-bold transition ${
              isActive
                ? 'bg-white text-red-700 shadow-md'
                : 'hover:bg-red-600'
            }`
          }
        >
          <ListOrdered className="w-5 h-5" />
          Order Products
        </NavLink>
      </div>

      {/* Desktop view: vertical sidebar */}
      <div className="hidden lg:flex flex-col gap-6 p-6">
        <NavLink
          to="/addproduct"
          className={({ isActive }) =>
            `flex items-center gap-3 px-4 py-3 rounded-lg text-lg font-bold transition ${
              isActive
                ? 'bg-white text-red-700 shadow'
                : 'hover:bg-red-600'
            }`
          }
        >
          <PlusCircle className="w-5 h-5" />
          Add Product
        </NavLink>
        <NavLink
          to="/listproduct"
          className={({ isActive }) =>
            `flex items-center gap-3 px-4 py-3 rounded-lg text-lg font-bold transition ${
              isActive
                ? 'bg-white text-red-700 shadow'
                : 'hover:bg-red-600'
            }`
          }
        >
          <ListOrdered className="w-5 h-5" />
           Product List
        </NavLink>
          <NavLink
          to="/orderproduct"
          className={({ isActive }) =>
            `flex items-center gap-2 px-4 py-2 rounded-lg text-lg font-bold transition ${
              isActive
                ? 'bg-white text-red-700 shadow-md'
                : 'hover:bg-red-600'
            }`
          }
        >
          <ListOrdered className="w-5 h-5" />
          Order Products
        </NavLink>
      </div>
    </div>
  );
};

export default SideBar;
