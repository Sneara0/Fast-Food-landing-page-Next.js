"use client"; 
import React, { useState } from "react";
import Image from "next/image";
import { FiMenu, FiX, FiSearch } from "react-icons/fi"; // react-icons import

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="w-full bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-16">
        
        

        {/* 🔸 Desktop Links */}
        <div className="hidden md:flex space-x-8">
          <a href="#" className="text-gray-700 hover:text-orange-500 font-medium">Home</a>
          <a href="#" className="text-gray-700 hover:text-orange-500 font-medium">Menu</a>
          <a href="#" className="text-gray-700 hover:text-orange-500 font-medium">Contact</a>
          <a href="#" className="text-gray-700 hover:text-orange-500 font-medium">Shop</a>
        </div>

        {/* 🔸 Desktop Search */}
        <div className="hidden md:flex items-center border border-gray-300 rounded-full px-2 py-1">
          <input
            type="text"
            placeholder="Search..."
            className="outline-none px-2 text-sm"
          />
          <FiSearch className="text-gray-500" size={20} />
        </div>

        {/* 🔸 Mobile Hamburger Menu */}
        <div className="md:hidden flex items-center">
          <button onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>
      </div>

      {/* 🔸 Mobile Menu (dropdown) */}
      {isOpen && (
        <div className="md:hidden px-4 pb-4 space-y-3 bg-white shadow">
          <a href="#" className="block text-gray-700 hover:text-orange-500">Home</a>
          <a href="#" className="block text-gray-700 hover:text-orange-500">Menu</a>
          <a href="#" className="block text-gray-700 hover:text-orange-500">Contact</a>
          <a href="#" className="block text-gray-700 hover:text-orange-500">Shop</a>
          
          {/* Mobile Search */}
          <div className="flex items-center border border-gray-300 rounded-full px-2 py-1">
            <input
              type="text"
              placeholder="Search..."
              className="outline-none px-2 text-sm w-full"
            />
            <FiSearch className="text-gray-500" size={20} />
          </div>
        </div>
      )}
    </nav>
  );
}
