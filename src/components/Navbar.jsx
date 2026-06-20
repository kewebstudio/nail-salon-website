import React from "react";

import {
  Menu,
  X,
  Heart,
  ShoppingCart,
} from "lucide-react";

import { Link } from "react-router-dom";

/* LOGO */

import logo from "../assets/images/logo.jpg";

export default function Navbar({
  menuOpen,
  setMenuOpen,
  setBookingOpen,
  setCartOpen,
  setWishlistOpen,
  cart = [],
  wishlist = [],
}) {

  return (

    <nav className="fixed top-0 left-0 w-full z-50 bg-[#1f0027]/80 backdrop-blur-2xl border-b border-pink-500/10 text-white">

      <div className="max-w-7xl mx-auto px-4 md:px-6 py-4 flex items-center justify-between">

        {/* LEFT */}

        <Link
          to="/"
          className="flex items-center gap-3"
        >

          <img
  src={logo}
  alt="logo"
  className="
    w-14
    h-14
    md:w-16
    md:h-16
    rounded-full
    object-cover
    border-2
    border-pink-500/30
    shadow-[0_0_25px_#ff1493]
  "
/>

          <div>

            <h1 className="text-xl md:text-2xl font-black tracking-wide text-pink-400 leading-none">
              PINK's
            </h1>

            <p className="text-[11px] md:text-xs tracking-[3px] text-pink-200 mt-1">
              NAIL BAR
            </p>
          </div>
        </Link>

        {/* DESKTOP MENU */}

        <div className="hidden md:flex items-center gap-8 text-sm font-medium">

          <Link
            to="/"
            className="hover:text-pink-400 transition duration-300"
          >
            Home
          </Link>

          <Link
            to="/services"
            className="hover:text-pink-400 transition duration-300"
          >
            Services
          </Link>

          <Link
            to="/collections"
            className="hover:text-pink-400 transition duration-300"
          >
            Collections
          </Link>

          <Link
            to="/gallery"
            className="hover:text-pink-400 transition duration-300"
          >
            Gallery
          </Link>

          <Link
            to="/contact"
            className="hover:text-pink-400 transition duration-300"
          >
            Contact
          </Link>
        </div>

        {/* DESKTOP RIGHT */}

        <div className="hidden md:flex items-center gap-3">

          {/* WISHLIST */}

          <button
            onClick={() => setWishlistOpen(true)}
            className="relative w-10 h-10 rounded-full bg-white/5 border border-pink-500/10 hover:bg-pink-500 transition duration-300 flex items-center justify-center"
          >

            <Heart size={17} />

            {wishlist.length > 0 && (

              <span className="absolute -top-1 -right-1 bg-pink-500 text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-bold">
                {wishlist.length}
              </span>
            )}
          </button>

          {/* CART */}

          <button
            onClick={() => setCartOpen(true)}
            className="relative w-10 h-10 rounded-full bg-white/5 border border-pink-500/10 hover:bg-pink-500 transition duration-300 flex items-center justify-center"
          >

            <ShoppingCart size={17} />

            {cart.length > 0 && (

              <span className="absolute -top-1 -right-1 bg-pink-500 text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-bold">
                {cart.length}
              </span>
            )}
          </button>

          {/* BOOK BUTTON */}

          <button
            onClick={() => setBookingOpen(true)}
            className="bg-gradient-to-r from-pink-500 to-fuchsia-500 hover:scale-105 transition-all duration-300 px-5 py-2.5 rounded-full text-sm font-semibold shadow-[0_0_25px_#ff1493]"
          >
            Book Now
          </button>
        </div>

        {/* MOBILE RIGHT */}

        <div className="flex items-center gap-2 md:hidden">

          {/* WISHLIST */}

          <button
            onClick={() => setWishlistOpen(true)}
            className="relative w-9 h-9 rounded-full bg-white/5 border border-pink-500/20 flex items-center justify-center"
          >

            <Heart size={16} />

            {wishlist.length > 0 && (

              <span className="absolute -top-1 -right-1 bg-pink-500 text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                {wishlist.length}
              </span>
            )}
          </button>

          {/* CART */}

          <button
            onClick={() => setCartOpen(true)}
            className="relative w-9 h-9 rounded-full bg-white/5 border border-pink-500/20 flex items-center justify-center"
          >

            <ShoppingCart size={16} />

            {cart.length > 0 && (

              <span className="absolute -top-1 -right-1 bg-pink-500 text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                {cart.length}
              </span>
            )}
          </button>

          {/* MENU BUTTON */}

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="w-9 h-9 rounded-full bg-white/5 border border-pink-500/20 flex items-center justify-center"
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* MOBILE MENU */}

      {menuOpen && (

        <div className="md:hidden border-t border-pink-500/10 bg-[#1f0027]/95 backdrop-blur-2xl px-5 py-6 animate-fadeIn">

          {/* LINKS */}

          <div className="flex flex-col gap-5 text-sm font-medium">

            <Link
              to="/"
              onClick={() => setMenuOpen(false)}
              className="hover:text-pink-400 transition"
            >
              Home
            </Link>

            <Link
              to="/services"
              onClick={() => setMenuOpen(false)}
              className="hover:text-pink-400 transition"
            >
              Services
            </Link>

            <Link
              to="/collections"
              onClick={() => setMenuOpen(false)}
              className="hover:text-pink-400 transition"
            >
              Collections
            </Link>

            <Link
              to="/gallery"
              onClick={() => setMenuOpen(false)}
              className="hover:text-pink-400 transition"
            >
              Gallery
            </Link>

            <Link
              to="/contact"
              onClick={() => setMenuOpen(false)}
              className="hover:text-pink-400 transition"
            >
              Contact
            </Link>
          </div>

          {/* MOBILE BOOK BUTTON */}

          <button
            onClick={() => {
              setBookingOpen(true);
              setMenuOpen(false);
            }}
            className="w-full mt-6 bg-gradient-to-r from-pink-500 to-fuchsia-500 py-3 rounded-full font-semibold shadow-[0_0_25px_#ff1493]"
          >
            Book Appointment
          </button>
        </div>
      )}
    </nav>
  );
}