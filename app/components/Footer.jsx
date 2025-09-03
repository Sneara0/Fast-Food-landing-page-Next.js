"use client";
import React from "react";
import { FaFacebookF, FaInstagram, FaTwitter, FaLinkedinIn } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-gray-800 text-gray-200 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-start md:items-center">
        
        {/* Left: Logo + Description */}
        <div className="mb-6 md:mb-0">
          <h2 className="text-2xl font-bold text-white mb-2">FastFood</h2>
          <p className="text-gray-400 max-w-xs">
            Delicious food delivered to your doorstep quickly and safely.
          </p>
        </div>

        {/* Middle: Links */}
        <div className="flex space-x-8 mb-6 md:mb-0">
          <div>
            <h3 className="font-semibold mb-2">Company</h3>
            <ul className="space-y-1">
              <li><a href="#" className="hover:text-orange-500 transition">About Us</a></li>
              <li><a href="#" className="hover:text-orange-500 transition">Menu</a></li>
              <li><a href="#" className="hover:text-orange-500 transition">Contact</a></li>
              <li><a href="#" className="hover:text-orange-500 transition">Shop</a></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-2">Support</h3>
            <ul className="space-y-1">
              <li><a href="#" className="hover:text-orange-500 transition">FAQs</a></li>
              <li><a href="#" className="hover:text-orange-500 transition">Help Center</a></li>
              <li><a href="#" className="hover:text-orange-500 transition">Privacy Policy</a></li>
            </ul>
          </div>
        </div>

        {/* Right: Social Media */}
        <div className="flex space-x-4">
          <a href="#" className="hover:text-orange-500 transition"><FaFacebookF /></a>
          <a href="#" className="hover:text-orange-500 transition"><FaInstagram /></a>
          <a href="#" className="hover:text-orange-500 transition"><FaTwitter /></a>
          <a href="#" className="hover:text-orange-500 transition"><FaLinkedinIn /></a>
        </div>

      </div>

      {/* Bottom Text */}
      <div className="mt-8 border-t border-gray-700 pt-4 text-center text-gray-400 text-sm">
        &copy; {new Date().getFullYear()} FastFood. All rights reserved.
      </div>
    </footer>
  );
}
