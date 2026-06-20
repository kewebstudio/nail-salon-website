import React, { useState } from "react";

import Footer from "../components/Footer";

import {
  Heart,
  ShoppingCart,
  ChevronLeft,
  ChevronRight,
  ArrowLeft,
} from "lucide-react";

import { useNavigate } from "react-router-dom";

/* PRODUCT IMAGES */

import chrome1 from "../assets/images/chrome-1.jpg";
import arcylic from "../assets/images/arcylic.jpg";
import cateye from "../assets/images/cat-eye-1.jpg";
import glitter from "../assets/images/glitter.jpg";
import french from "../assets/images/french-nail.jpg";
import bridal1 from "../assets/images/bridal-1.jpg";
import nailextension from "../assets/images/nail-extension.jpg";
import korean from "../assets/images/korean.jpg";
import gel from "../assets/images/nails-gel.jpg";

export default function Collections({
  setBookingOpen,
  setCartOpen,
  setWishlistOpen,
  addToCart,
  addToWishlist,
}) {

  const navigate = useNavigate();

  /* PRODUCTS */

  const products = [

    {
      id: 1,
      name: "Chrome Collection",
      price: 899,
      image: chrome1,
      category: "Chrome Nails",
    },

    {
      id: 2,
      name: "Glitter Collection",
      price: 1299,
      image: glitter,
      category: "Glitter Nails",
    },

    {
      id: 3,
      name: "French Nail Set",
      price: 1499,
      image: french,
      category: "French Nails",
    },

    {
      id: 4,
      name: "Bridal Luxury",
      price: 2499,
      image: bridal1,
      category: "Bridal Nails",
    },

    {
      id: 5,
      name: "Acrylic Perfection",
      price: 1799,
      image: arcylic,
      category: "Acrylic Nails",
    },

    {
      id: 6,
      name: "Cat Eye Shine",
      price: 1599,
      image: cateye,
      category: "Cat Eye Nails",
    },

    {
      id: 7,
      name: "Korean Glass Nails",
      price: 1899,
      image: korean,
      category: "Korean Nails",
    },

    {
      id: 8,
      name: "Luxury Extensions",
      price: 2299,
      image: nailextension,
      category: "Nail Extensions",
    },

    {
      id: 9,
      name: "Gel Nail Finish",
      price: 1099,
      image: gel,
      category: "Gel Nails",
    },

    {
      id: 10,
      name: "Luxury Chrome",
      price: 1399,
      image: chrome1,
      category: "Chrome Nails",
    },

    {
      id: 11,
      name: "Diamond Glitter",
      price: 1999,
      image: glitter,
      category: "Glitter Nails",
    },

    {
      id: 12,
      name: "Soft French",
      price: 1599,
      image: french,
      category: "French Nails",
    },
  ];

  /* PAGINATION */

  const productsPerPage = 10;

  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(
    products.length / productsPerPage
  );

  const startIndex =
    (currentPage - 1) * productsPerPage;

  const currentProducts = products.slice(
    startIndex,
    startIndex + productsPerPage
  );

  return (

    <div className="bg-[#2b0036] text-white min-h-screen overflow-hidden">

      {/* HERO */}

      <section className="pt-24 pb-12 px-4 md:px-6 relative overflow-hidden">

        {/* GLOW */}

        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[350px] h-[350px] bg-pink-500/20 blur-[120px] rounded-full"></div>

        <div className="relative z-10 max-w-3xl mx-auto">

          {/* BACK BUTTON */}

          <div className="flex justify-start mb-6">

            <button
              onClick={() => navigate("/")}
              className="
                w-10
                h-10
                rounded-full
                bg-white/5
                border
                border-pink-500/20
                hover:bg-pink-500
                transition
                flex
                items-center
                justify-center
              "
            >
              <ArrowLeft size={18} />
            </button>
          </div>

          {/* TEXT */}

          <div className="text-center">

            <p className="uppercase tracking-[6px] text-pink-400 text-sm mb-4">
              Collections
            </p>

            <h1 className="text-4xl md:text-6xl font-black leading-tight">

              Trending

              <span className="text-pink-400">
                {" "}Nail Products
              </span>
            </h1>

            <p className="text-gray-400 mt-6 leading-relaxed">
              Premium luxury nail collections designed for beauty,
              glamour, elegance, and modern fashion.
            </p>
          </div>
        </div>
      </section>

      {/* PRODUCTS */}

      <section className="pb-20 px-4 md:px-6">

        <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-3 gap-4 md:gap-7">

          {currentProducts.map((item) => (

            <div
              key={item.id}
              className="group bg-white/5 border border-pink-500/10 rounded-[24px] overflow-hidden hover:border-pink-500/40 transition"
            >

              {/* IMAGE */}

              <div className="overflow-hidden relative">

                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-[180px] md:h-[320px] object-cover group-hover:scale-110 transition duration-500"
                />

                {/* CATEGORY */}

                <div className="absolute top-3 left-3 bg-black/50 backdrop-blur-md px-3 py-1 rounded-full text-[10px] md:text-xs border border-pink-500/20">

                  {item.category}
                </div>
              </div>

              {/* CONTENT */}

              <div className="p-3 md:p-5">

                <div className="flex items-start justify-between gap-3">

                  <div>

                    <h3 className="text-sm md:text-xl font-bold leading-tight">
                      {item.name}
                    </h3>

                    <p className="text-pink-400 mt-2 font-semibold text-sm md:text-base">
                      ₹{item.price.toLocaleString("en-IN")}
                    </p>
                  </div>

                  {/* WISHLIST */}

                  <button
                    onClick={() => {
                      addToWishlist(item);
                      setWishlistOpen(true);
                    }}
                    className="w-9 h-9 md:w-11 md:h-11 rounded-full bg-white/5 border border-pink-500/10 hover:bg-pink-500 transition flex items-center justify-center"
                  >
                    <Heart size={16} />
                  </button>
                </div>

                {/* BUTTONS */}

                <div className="flex gap-2 md:gap-3 mt-4">

                  {/* CART */}

                  <button
                    onClick={() => {
                      addToCart(item);
                      setCartOpen(true);
                    }}
                    className="flex-1 bg-gradient-to-r from-pink-500 to-fuchsia-500 hover:scale-[1.02] transition py-2.5 md:py-3 rounded-full text-xs md:text-sm font-semibold shadow-[0_0_20px_rgba(255,20,147,0.3)] flex items-center justify-center gap-2"
                  >
                    <ShoppingCart size={14} />

                    Add
                  </button>

                  {/* BOOK */}

                  <button
                    onClick={() => setBookingOpen(true)}
                    className="px-3 md:px-5 border border-pink-500/20 hover:bg-pink-500/10 transition rounded-full text-xs md:text-sm"
                  >
                    Book
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* PAGINATION */}

        {totalPages > 1 && (

          <div className="flex items-center justify-center gap-4 mt-14">

            {/* PREVIOUS */}

            <button
              disabled={currentPage === 1}
              onClick={() =>
                setCurrentPage(currentPage - 1)
              }
              className="w-12 h-12 rounded-full border border-pink-500/20 bg-white/5 hover:bg-pink-500 disabled:opacity-40 transition flex items-center justify-center"
            >
              <ChevronLeft size={20} />
            </button>

            {/* PAGE */}

            <div className="px-6 py-3 rounded-full bg-white/5 border border-pink-500/20 font-semibold">

              Page {currentPage} of {totalPages}
            </div>

            {/* NEXT */}

            <button
              disabled={currentPage === totalPages}
              onClick={() =>
                setCurrentPage(currentPage + 1)
              }
              className="w-12 h-12 rounded-full border border-pink-500/20 bg-white/5 hover:bg-pink-500 disabled:opacity-40 transition flex items-center justify-center"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        )}
      </section>

      <Footer />
    </div>
  );
}