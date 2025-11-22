import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FaBars, FaTimes } from "react-icons/fa";

const HomeNavbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed w-full top-0 z-50 bg-gradient-to-r from-[#F7EAF8] via-[#dfc7f5] to-[#dcb9f5] shadow-md">
      <div className="max-w-7xl mx-auto flex justify-end items-center px-4 sm:px-6 md:px-8 h-16">
        {/* Desktop links */}
        <div className="hidden sm:flex gap-6">
          <Link
            to="/gallery"
            className="text-[#7A4E67] font-semibold px-3 py-2 rounded-lg hover:transition-transform duration-300 transform hover:-translate-y-1 text-center"
          >
            Gallery
          </Link>
          <Link
            to="/cart"
            className="text-[#7A4E67] font-semibold px-3 py-2 rounded-lg hover:transition-transform duration-300 transform hover:-translate-y-1 text-center"
          >
            Cart
          </Link>
          <a
            href="/contact"
            className="text-[#7A4E67] font-semibold px-3 py-2 rounded-lg hover:transition-transform duration-300 transform hover:-translate-y-1 text-center"
          >
            Contact
          </a>
        </div>

        {/* Mobile hamburger */}
        <div className="sm:hidden">
          <button onClick={() => setOpen(!open)}>
            {open ? <FaTimes size={24} /> : <FaBars size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="sm:hidden bg-gradient-to-r from-[#F7EAF8] via-[#dfc7f5] to-[#dcb9f5] shadow-md flex flex-col items-center py-2 gap-2">
          <Link
            to="/gallery"
            className="text-[#7A4E67] font-semibold px-3 py-2 rounded-lg hover:transition-transform duration-300 transform hover:-translate-y-1 text-center"
          >
            Gallery
          </Link>
          <Link
            to="/cart"
            className="text-[#7A4E67] font-semibold px-3 py-2 rounded-lg hover:transition-transform duration-300 transform hover:-translate-y-1 text-center"
          >
            Cart
          </Link>
          <a
            href="/contact"
            className="text-[#7A4E67] font-semibold px-3 py-2 rounded-lg hover:transition-transform duration-300 transform hover:-translate-y-1 text-center"
          >
            Contact
          </a>
        </div>
      )}
    </nav>
  );
};

export default HomeNavbar;
