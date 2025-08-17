import React, { useState } from "react";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-gradient-to-r from-blue-600 to-blue-800 text-white shadow-md fixed w-full z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <h1 className="font-extrabold text-2xl tracking-wide cursor-pointer">
          MyWebsite
        </h1>

        {/* Desktop Links */}
        <ul className="hidden md:flex space-x-8 text-lg font-medium">
          <li>
            <a href="#" className="hover:text-yellow-300 transition">
              Home
            </a>
          </li>
          <li>
            <a href="#" className="hover:text-yellow-300 transition">
              About
            </a>
          </li>
          <li>
            <a href="#" className="hover:text-yellow-300 transition">
              Services
            </a>
          </li>
          <li>
            <a href="#" className="hover:text-yellow-300 transition">
              Contact
            </a>
          </li>
        </ul>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden flex flex-col space-y-1.5 focus:outline-none"
        >
          <span
            className={`block h-0.5 w-6 bg-white transform transition duration-300 ${
              open ? "rotate-45 translate-y-2" : ""
            }`}
          ></span>
          <span
            className={`block h-0.5 w-6 bg-white transition duration-300 ${
              open ? "opacity-0" : ""
            }`}
          ></span>
          <span
            className={`block h-0.5 w-6 bg-white transform transition duration-300 ${
              open ? "-rotate-45 -translate-y-2" : ""
            }`}
          ></span>
        </button>
      </div>

      {/* Mobile Links */}
      <div
        className={`md:hidden bg-blue-700 transition-all duration-500 overflow-hidden ${
          open ? "max-h-60" : "max-h-0"
        }`}
      >
        <ul className="flex flex-col items-center space-y-6 py-6 text-lg font-medium">
          <li>
            <a href="#" className="hover:text-yellow-300 transition">
              Home
            </a>
          </li>
          <li>
            <a href="#" className="hover:text-yellow-300 transition">
              About
            </a>
          </li>
          <li>
            <a href="#" className="hover:text-yellow-300 transition">
              Services
            </a>
          </li>
          <li>
            <a href="#" className="hover:text-yellow-300 transition">
              Contact
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
