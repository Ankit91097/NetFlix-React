import React from "react";
import { FaUserCircle } from "react-icons/fa";

const Navbar = () => {
  return (
    <header className="fixed top-0 w-full flex items-center justify-between px-6 py-4 bg-gradient-to-b from-black z-50">
      {/* Logo */}
      <h1 className="text-red-600 font-bold text-3xl">NETFLIX</h1>

      {/* Nav Links */}
      <nav className="hidden md:flex gap-6 text-white font-medium">
        <a href="#">Home</a>
        <a href="#">TV Shows</a>
        <a href="#">Movies</a>
        <a href="#">New & Popular</a>
        <a href="#">My List</a>
      </nav>

      {/* User Icon */}
      <FaUserCircle className="text-white text-3xl cursor-pointer" />
    </header>
  );
};

export default Navbar;
