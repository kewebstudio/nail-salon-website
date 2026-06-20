import React from "react";

import {
  Star,
  ArrowRight,
} from "lucide-react";

import { Link } from "react-router-dom";

export default function Hero({ setBookingOpen }) {

  return (

    <section
      id="home"
      className="relative overflow-hidden pt-24 pb-2"
    >

      {/* SOFT GLOWS */}

      <div className="absolute top-0 left-0 w-[180px] h-[180px] bg-pink-500/20 blur-[90px] rounded-full"></div>

      <div className="absolute right-0 top-20 w-[180px] h-[180px] bg-fuchsia-500/20 blur-[90px] rounded-full"></div>

      {/* CONTENT */}

      <div className="max-w-4xl mx-auto px-4 relative z-10 text-center">

        {/* SMALL TAG */}

        <div className="inline-flex items-center gap-2 bg-white/5 border border-pink-500/20 rounded-full px-4 py-2 backdrop-blur-md">

          <span className="w-2 h-2 rounded-full bg-pink-500"></span>

          <p className="text-[11px] tracking-wide text-pink-300">
            Pink's Nail Bar • Hyderabad
          </p>
        </div>

        {/* TITLE */}

        <h1 className="mt-7 text-4xl md:text-6xl font-black leading-tight">

          Trendy Luxury

          <br />

          <span className="text-pink-400">
            Nail Art Studio
          </span>
        </h1>

        {/* SHORT BIO */}

        <p className="mt-5 text-sm md:text-base text-gray-300 leading-relaxed max-w-md mx-auto">

          Press-on nails • Bridal sets • Korean nails • Custom luxury designs

        </p>

        {/* BUTTONS */}

        <div className="flex justify-center flex-wrap gap-3 mt-8">

          {/* BOOK */}

          <button
            onClick={() => setBookingOpen(true)}
            className="bg-gradient-to-r from-pink-500 to-fuchsia-500 px-6 py-3 rounded-full text-sm font-semibold shadow-[0_0_30px_#ff1493] hover:scale-105 transition flex items-center gap-2"
          >
            Book Now

            <ArrowRight size={16} />
          </button>

          {/* COLLECTIONS */}

          <Link
            to="/collections"
            className="border border-pink-500/20 hover:bg-pink-500/10 transition px-6 py-3 rounded-full text-sm"
          >
            Explore Sets
          </Link>
        </div>

        {/* REVIEWS */}

        <div className="flex justify-center items-center gap-2 mt-7">

          <div className="flex text-yellow-400">

            <Star fill="gold" size={14} />
            <Star fill="gold" size={14} />
            <Star fill="gold" size={14} />
            <Star fill="gold" size={14} />
            <Star fill="gold" size={14} />
          </div>

          <p className="text-xs text-gray-400">
            5.0 Luxury Nail Studio
          </p>
        </div>
      </div>
    </section>
  );
}