"use client"; 

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Footer from "./components/Footer";


export default function Home() {
  return (
    <div>
     
      <Navbar />
      <h1 className="text-3xl font-bold text-center mt-10">Welcome to Fast Food Delivery 🍔</h1>

 
      <Hero />
      <Footer />

     
     
    </div>
  );
}
