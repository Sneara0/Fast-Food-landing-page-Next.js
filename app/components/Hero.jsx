"use client";
import React from "react";
import Image from "next/image";
import { FaPlay, FaStar } from "react-icons/fa";

export default function Hero() {
  return (
    <section className="relative bg-gradient-to-r from-orange-100 to-orange-50 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 flex flex-col md:flex-row items-center rounded-2xl shadow-lg">
      

      <div className="md:w-1/2 space-y-6">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-800">
          Fast Food Delivery
        </h1>
        <p className="text-gray-600 text-lg">
          Delicious food delivered to your doorstep quickly and safely.
        </p>

      
        <div className="flex items-center space-x-4">
          <button className="bg-orange-500 text-white px-6 py-3 rounded-full hover:bg-orange-600 hover:scale-105 transition duration-300">
            Order Now
          </button>
          <div className="flex items-center space-x-2 cursor-pointer group">
            <FaPlay className="text-orange-500 w-6 h-6 group-hover:scale-110 transition-transform duration-300" />
            <span className="text-gray-700 font-medium group-hover:text-orange-500 transition-colors duration-300">
              Watch Video
            </span>
          </div>
        </div>

      
        <div className="flex items-center space-x-1">
          <FaStar className="text-yellow-400" />
          <FaStar className="text-yellow-400" />
          <FaStar className="text-yellow-400" />
          <FaStar className="text-yellow-400" />
          <FaStar className="text-gray-300" />
          <span className="text-gray-600 ml-2">(4.0 Rating)</span>
        </div>
      </div>

  
      <div className="md:w-1/2 mt-10 md:mt-0 flex justify-center relative w-full h-96">
        <Image
          src="/hero-food.png"
          alt="Delicious Food"
          fill
          className="object-cover rounded-2xl shadow-lg hover:scale-105 transition-transform duration-300"
        />
      </div>
    </section>
  );
}
