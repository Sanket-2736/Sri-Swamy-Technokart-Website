import { useState } from "react";
import { Search, Menu, X } from "lucide-react"; // Added Menu & X icons
import { Comapany_Logo } from "../assets/constants";
import { NavLink } from "react-router-dom";

export default function Navbar() {
  const [search, setSearch] = useState("");
  const [isOpen, setIsOpen] = useState(false); // Sidebar toggle

  // Tailwind styles for active and inactive links
  const linkClass = ({ isActive }) =>
    isActive
      ? "text-blue-600 font-semibold border-b-2 border-blue-600 pb-1 transition-all"
      : "text-gray-700 hover:text-blue-600 font-medium transition-all";

  return (
    <nav className="w-full bg-white shadow-md fixed top-0 left-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <img src={Comapany_Logo} alt="Company Logo" className="h-10 w-auto" />
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-8">
            <NavLink to="/" className={linkClass}>Home</NavLink>
            <NavLink to="/about" className={linkClass}>About Us</NavLink>
            <NavLink to="/products" className={linkClass}>Products</NavLink>
            <NavLink to="/blogs" className={linkClass}>Blogs</NavLink>
            <NavLink to="/contact" className={linkClass}>Contact Us</NavLink>
          </div>

          {/* Right Section (Search + Social + Mobile Menu) */}
          <div className="flex items-center space-x-4">
            {/* Search Bar */}
            <div className="relative hidden sm:block">
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search..."
                className="pl-10 pr-4 py-1 border rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <Search className="w-4 h-4 absolute left-3 top-2 text-gray-500" />
            </div>

            {/* Facebook Handle */}
            <a
              href="https://facebook.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:text-blue-700 hidden sm:block"
            >
              <i className="fab fa-facebook text-2xl"></i>
            </a>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 text-gray-700 hover:text-blue-600 focus:outline-none"
              onClick={() => setIsOpen(true)}
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Sidebar */}
      {isOpen && (
        <div className="fixed inset-0 bg-black/40 z-50 md:hidden">
          <div className="fixed top-0 left-0 w-64 h-full bg-white shadow-lg p-6 flex flex-col">
            {/* Close Button */}
            <button
              className="self-end mb-6 text-gray-700 hover:text-red-500"
              onClick={() => setIsOpen(false)}
            >
              <X className="w-6 h-6" />
            </button>

            {/* Sidebar Links */}
            <nav className="flex flex-col space-y-4 text-lg">
              <NavLink to="/" className={linkClass} onClick={() => setIsOpen(false)}>Home</NavLink>
              <NavLink to="/about" className={linkClass} onClick={() => setIsOpen(false)}>About Us</NavLink>
              <NavLink to="/products" className={linkClass} onClick={() => setIsOpen(false)}>Products</NavLink>
              <NavLink to="/blogs" className={linkClass} onClick={() => setIsOpen(false)}>Blogs</NavLink>
              <NavLink to="/contact" className={linkClass} onClick={() => setIsOpen(false)}>Contact Us</NavLink>
            </nav>

            {/* Sidebar Search */}
            <div className="mt-6 relative">
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search..."
                className="pl-10 pr-4 py-2 border rounded-md w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <Search className="w-4 h-4 absolute left-3 top-3 text-gray-500" />
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
