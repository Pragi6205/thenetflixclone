import React, { useState, useEffect } from "react";
import { FiSearch, FiMenu, FiX } from "react-icons/fi";
import { MdNotifications } from "react-icons/md";

/**
 * Netflix-style Navigation Bar
 * Features: Logo, navigation links, search, notifications, profile menu
 * Sticky header with scroll-based opacity effect
 */
const Nav = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Dynamic background opacity based on scroll
  const bgOpacity = scrollY > 50 ? "bg-black bg-opacity-95" : "bg-gradient-to-b from-black to-transparent";

  return (
    <nav
      className={`fixed top-0 w-full z-50 ${bgOpacity} transition-all duration-300 px-4 md:px-8 py-4`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center">
          <h1 className="text-3xl md:text-4xl font-bold text-red-600 tracking-wider">
            NETFLIX
          </h1>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          <a href="/" className="text-white hover:text-gray-300 transition-colors text-sm font-medium">
            Home
          </a>
          <a href="#" className="text-white hover:text-gray-300 transition-colors text-sm font-medium">
            TV Shows
          </a>
          <a href="#" className="text-white hover:text-gray-300 transition-colors text-sm font-medium">
            Movies
          </a>
          <a href="#" className="text-white hover:text-gray-300 transition-colors text-sm font-medium">
            New & Popular
          </a>
          <a href="#" className="text-white hover:text-gray-300 transition-colors text-sm font-medium">
            My List
          </a>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-4">
          {/* Search */}
          <div className="relative">
            <button
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              className="text-white hover:text-gray-300 transition-colors"
            >
              <FiSearch size={20} />
            </button>
            {isSearchOpen && (
              <input
                type="text"
                placeholder="Search..."
                className="absolute right-0 top-full mt-2 px-3 py-2 bg-gray-900 text-white rounded border border-gray-700 w-48 focus:outline-none focus:border-red-600"
              />
            )}
          </div>

          {/* Notifications */}
          <button className="text-white hover:text-gray-300 transition-colors hidden md:block">
            <MdNotifications size={20} />
          </button>

          {/* Profile */}
          <div className="hidden md:flex items-center gap-2 ml-2">
            <button className="netflix-btn px-4 py-2 text-sm">
              Sign In
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-white hover:text-gray-300 transition-colors"
          >
            {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-black bg-opacity-95 border-b border-gray-700 py-4">
          <div className="flex flex-col gap-4 px-4">
            <a href="/" className="text-white hover:text-red-600 transition-colors">
              Home
            </a>
            <a href="#" className="text-white hover:text-red-600 transition-colors">
              TV Shows
            </a>
            <a href="#" className="text-white hover:text-red-600 transition-colors">
              Movies
            </a>
            <a href="#" className="text-white hover:text-red-600 transition-colors">
              New & Popular
            </a>
            <a href="#" className="text-white hover:text-red-600 transition-colors">
              My List
            </a>
            <button className="netflix-btn w-full mt-2">Sign In</button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Nav;
