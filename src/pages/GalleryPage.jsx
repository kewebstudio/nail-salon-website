import React, { useState } from "react";

import {
  ChevronLeft,
  ChevronRight,
  ArrowLeft,
} from "lucide-react";

import { useNavigate } from "react-router-dom";

import Footer from "../components/Footer";

/* IMAGES */

import chrome1 from "../assets/images/chrome-1.jpg";
import glitter from "../assets/images/glitter.jpg";
import french from "../assets/images/french-nail.jpg";
import bridal1 from "../assets/images/bridal-1.jpg";
import arcylic from "../assets/images/arcylic.jpg";
import cateye from "../assets/images/cat-eye-1.jpg";
import korean from "../assets/images/korean.jpg";
import nailextension from "../assets/images/nail-extension.jpg";
import gel from "../assets/images/nails-gel.jpg";

export default function GalleryPage() {

  const navigate = useNavigate();

  const galleryItems = [

    {
      id: 1,
      name: "Chrome Luxury",
      image: chrome1,
      category: "Chrome Nails",
    },

    {
      id: 2,
      name: "Pink Glitter",
      image: glitter,
      category: "Glitter Nails",
    },

    {
      id: 3,
      name: "French Elegance",
      image: french,
      category: "French Nails",
    },

    {
      id: 4,
      name: "Bridal Shine",
      image: bridal1,
      category: "Bridal Nails",
    },

    {
      id: 5,
      name: "Acrylic Perfection",
      image: arcylic,
      category: "Acrylic Nails",
    },

    {
      id: 6,
      name: "Cat Eye Glow",
      image: cateye,
      category: "Cat Eye Nails",
    },

    {
      id: 7,
      name: "Korean Glass Nails",
      image: korean,
      category: "Korean Nails",
    },

    {
      id: 8,
      name: "Luxury Extensions",
      image: nailextension,
      category: "Nail Extensions",
    },

    {
      id: 9,
      name: "Gel Nail Finish",
      image: gel,
      category: "Gel Nails",
    },

    {
      id: 10,
      name: "Luxury Chrome",
      image: chrome1,
      category: "Luxury Nails",
    },

    {
      id: 11,
      name: "Soft Bridal",
      image: bridal1,
      category: "Bridal Nails",
    },

    {
      id: 12,
      name: "Elegant Acrylic",
      image: arcylic,
      category: "Acrylic Nails",
    },
  ];

  /* PAGINATION */

  const itemsPerPage = 10;

  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(
    galleryItems.length / itemsPerPage
  );

  const startIndex =
    (currentPage - 1) * itemsPerPage;

  const currentItems =
    galleryItems.slice(
      startIndex,
      startIndex + itemsPerPage
    );

  return (

    <div className="bg-[#2b0036] text-white min-h-screen overflow-hidden">

      {/* HERO */}

      <section className="pt-24 pb-10 px-4 md:px-6 relative overflow-hidden">

        {/* GLOW */}

        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[300px] h-[300px] bg-pink-500/20 blur-[120px] rounded-full"></div>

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

            <p className="uppercase tracking-[7px] text-pink-400 text-sm mb-4">
              Gallery
            </p>

            <h1 className="text-4xl md:text-6xl font-black leading-tight">

              Luxury Nail

              <span className="text-pink-400">
                {" "}Gallery
              </span>
            </h1>

            <p className="text-gray-400 mt-6 leading-relaxed max-w-2xl mx-auto">
              Explore premium nail artistry crafted for elegance,
              glamour, modern beauty, and luxury styling inspiration.
            </p>
          </div>
        </div>
      </section>

      {/* GALLERY */}

      <section className="pb-20 px-4 md:px-6">

        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-7">

          {currentItems.map((item) => (

            <div
              key={item.id}
              className="group bg-white/5 border border-pink-500/10 rounded-[26px] overflow-hidden hover:border-pink-500/40 hover:-translate-y-1 transition duration-300"
            >

              {/* IMAGE */}

              <div className="overflow-hidden relative">

                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-[220px] md:h-[340px] object-cover group-hover:scale-110 transition duration-500"
                />

                {/* OVERLAY */}

                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>

                {/* CATEGORY */}

                <div className="absolute top-3 left-3 bg-black/40 backdrop-blur-md px-3 py-1 rounded-full text-[10px] md:text-xs border border-pink-500/20">
                  {item.category}
                </div>
              </div>

              {/* CONTENT */}

              <div className="p-4">

                <h3 className="text-sm md:text-xl font-bold leading-tight">
                  {item.name}
                </h3>

                <p className="text-pink-400 text-xs md:text-sm mt-2">
                  Luxury Nail Design
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* PAGINATION */}

        {totalPages > 1 && (

          <div className="flex items-center justify-center gap-3 mt-14">

            {/* PREVIOUS */}

            <button
              onClick={() =>
                setCurrentPage(currentPage - 1)
              }
              disabled={currentPage === 1}
              className={`w-11 h-11 rounded-full flex items-center justify-center border transition

              ${
                currentPage === 1
                  ? "opacity-40 cursor-not-allowed border-pink-500/10"
                  : "border-pink-500/20 hover:bg-pink-500"
              }`}
            >
              <ChevronLeft size={18} />
            </button>

            {/* PAGE BUTTONS */}

            {[...Array(totalPages)].map((_, index) => (

              <button
                key={index}
                onClick={() =>
                  setCurrentPage(index + 1)
                }
                className={`w-11 h-11 rounded-full font-semibold transition

                ${
                  currentPage === index + 1
                    ? "bg-gradient-to-r from-pink-500 to-fuchsia-500 shadow-[0_0_20px_#ff1493]"
                    : "bg-white/5 border border-pink-500/20 hover:bg-pink-500"
                }`}
              >
                {index + 1}
              </button>
            ))}

            {/* NEXT */}

            <button
              onClick={() =>
                setCurrentPage(currentPage + 1)
              }
              disabled={currentPage === totalPages}
              className={`w-11 h-11 rounded-full flex items-center justify-center border transition

              ${
                currentPage === totalPages
                  ? "opacity-40 cursor-not-allowed border-pink-500/10"
                  : "border-pink-500/20 hover:bg-pink-500"
              }`}
            >
              <ChevronRight size={18} />
            </button>
          </div>
        )}
      </section>

      <Footer />
    </div>
  );
}