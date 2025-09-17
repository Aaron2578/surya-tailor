import React, { useState } from "react";
import { Link } from "react-router-dom";
import { BsScissors } from "react-icons/bs";
import { HiOutlineMenu, HiOutlineX } from "react-icons/hi"; // Burger & Close icons

function NavBar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="w-[90%] my-5 mx-auto flex justify-between items-center font-['Pacifico']">
      {/* Logo Section */}
      <h3 className="flex items-baseline font-['Pacifico']">
        <span className="text-3xl md:text-3xl pr-2">Surya</span>
        <div className="flex items-center">
          <span>Tailor</span>
          <BsScissors />
        </div>
      </h3>

      {/* Desktop Menu */}
      <ul className="hidden md:flex justify-end gap-10 text-lg">
        <Link to="/">Home</Link>
        <Link to="">Design</Link>
        <Link to="">Works</Link>
      </ul>

      {/* Burger Icon */}
      <div className="md:hidden">
        <button onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <HiOutlineX size={28} /> : <HiOutlineMenu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="absolute top-20 left-0 w-full bg-white shadow-md z-50 flex flex-col items-center gap-6 py-6 text-lg md:hidden">
          <Link to="/" onClick={() => setIsOpen(false)}>
            Home
          </Link>
          <Link to="/design" onClick={() => setIsOpen(false)}>
            Design
          </Link>
          <Link to="/works" onClick={() => setIsOpen(false)}>
            Works
          </Link>
        </div>
      )}
    </div>
  );
}

export default NavBar;
