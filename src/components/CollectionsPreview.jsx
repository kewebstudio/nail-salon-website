import React from "react";

import {
  Heart,
  ShoppingCart,
  ArrowRight,
  Sparkles,
} from "lucide-react";

import { Link } from "react-router-dom";

/* IMAGES */

import chrome1 from "../assets/images/chrome-1.jpg";
import glitter from "../assets/images/glitter.jpg";
import french from "../assets/images/french-nail.jpg";
import bridal from "../assets/images/bridal-1.jpg";

export default function TrendingCollections({
  setCartOpen,
  setWishlistOpen,
  addToCart,
  addToWishlist,
}) {

  const products = [
    {
      id: 1,
      name: "Chrome Collection",
      price: "₹899",
      image: chrome1,
      description:
        "Luxury chrome nail collection with premium glossy finish.",
    },

    {
      id: 2,
      name: "Glitter Collection",
      price: "₹1,299",
      image: glitter,
      description:
        "Elegant glitter nails designed for party glam looks.",
    },

    {
      id: 3,
      name: "French Nail Set",
      price: "₹1,499",
      image: french,
      description:
        "Modern french tips with premium salon styling.",
    },

    {
      id: 4,
      name: "Bridal Luxury",
      price: "₹2,499",
      image: bridal,
      description:
        "Premium bridal nail collection for wedding elegance.",
    },
  ];

  return (
    <section
      className="py-16 px-4 md:px-6 bg-gradient-to-b from-[#2b0036] to-[#3a014e]"
    >

      <div className="max-w-7xl mx-auto">

        {/* HEADER */}

        <div className="flex items-center justify-between mb-10">

          <div>

            <p className="uppercase tracking-[5px] text-pink-400 text-sm mb-2">
              Collections
            </p>

            <h2 className="text-3xl md:text-5xl font-black">
              Trending Collections
            </h2>
          </div>

          {/* DESKTOP BUTTON */}

          <Link
            to="/collections"
            className="hidden md:flex items-center gap-2 text-pink-400 hover:text-pink-300 transition font-medium"
          >

            View More

            <ArrowRight size={18} />
          </Link>
        </div>

        {/* PRODUCTS GRID */}

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-5">

          {products.map((product) => (

            <div
              key={product.id}
              className="group bg-white/5 border border-pink-500/20 rounded-[24px] overflow-hidden backdrop-blur-xl hover:-translate-y-2 hover:shadow-[0_0_30px_rgba(255,20,147,0.25)] transition duration-300"
            >

              {/* IMAGE */}

              <div className="overflow-hidden relative">

                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-40 md:h-64 object-cover group-hover:scale-110 transition duration-500"
                />

                {/* WISHLIST BUTTON */}

                <button
                  onClick={() => {

                    addToWishlist(product);

                    setWishlistOpen(true);
                  }}
                  className="absolute top-3 right-3 w-9 h-9 rounded-full bg-black/40 backdrop-blur-md border border-white/10 flex items-center justify-center hover:bg-pink-500 transition"
                >
                  <Heart size={16} />
                </button>
              </div>

              {/* CONTENT */}

              <div className="p-3 md:p-5">

                {/* TOP */}

                <div className="flex items-start justify-between gap-3">

                  <div>

                    <h3 className="text-sm md:text-xl font-bold leading-tight">
                      {product.name}
                    </h3>

                    <p className="text-pink-400 font-bold mt-1 text-sm md:text-base">
                      {product.price}
                    </p>
                  </div>

                  {/* ICON */}

                  <div className="hidden md:flex w-10 h-10 rounded-xl bg-gradient-to-r from-pink-500 to-fuchsia-500 items-center justify-center shadow-[0_0_20px_#ff1493]">

                    <Sparkles size={18} />
                  </div>
                </div>

                {/* DESCRIPTION */}

                <p className="text-gray-400 text-xs md:text-sm leading-relaxed mt-3 line-clamp-2">
                  {product.description}
                </p>

                {/* BUTTONS */}

                <div className="flex gap-3 mt-4">

                  {/* ADD CART */}

                  <button
                    onClick={() => {

                      addToCart(product);

                      setCartOpen(true);
                    }}
                    className="flex-1 bg-gradient-to-r from-pink-500 to-fuchsia-500 hover:scale-[1.02] transition py-2.5 md:py-3 rounded-full text-sm md:text-base font-semibold shadow-[0_0_20px_rgba(255,20,147,0.3)] flex items-center justify-center gap-2"
                  >
                    <ShoppingCart size={16} />

                    Add Cart
                  </button>

                  {/* HEART */}

                  <button
                    onClick={() => {

                      addToWishlist(product);

                      setWishlistOpen(true);
                    }}
                    className="w-11 rounded-full border border-pink-500/20 bg-white/5 hover:bg-pink-500 transition flex items-center justify-center"
                  >
                    <Heart size={18} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* MOBILE BUTTON */}

        <div className="flex justify-center mt-10 md:hidden">

          <Link
            to="/collections"
            className="flex items-center gap-2 bg-gradient-to-r from-pink-500 to-fuchsia-500 px-6 py-3 rounded-full font-semibold shadow-[0_0_25px_#ff1493]"
          >

            View All Collections

            <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}