import React, { useState } from "react";

import {
  ChevronRight,
  X,
} from "lucide-react";

import { Link } from "react-router-dom";

/* IMAGES */

import bridal from "../assets/images/bridal-1.jpg";
import chrome1 from "../assets/images/chrome-1.jpg";
import chrome2 from "../assets/images/chrome-2.jpg";
import french from "../assets/images/french-nail.jpg";
import glitter from "../assets/images/glitter.jpg";
import korean from "../assets/images/korean.jpg";
import extension from "../assets/images/nail-extension.jpg";
import gel2 from "../assets/images/nail-gel-2.jpg";

export default function GalleryPreview() {

  const [selectedImage, setSelectedImage] = useState(null);

  const galleryImages = [
    {
      id: 1,
      image: chrome1,
      title: "Chrome Luxury",
    },

    {
      id: 2,
      image: chrome2,
      title: "Mirror Shine",
    },

    {
      id: 3,
      image: bridal,
      title: "Bridal Nails",
    },

    {
      id: 4,
      image: korean,
      title: "Korean Style",
    },

    {
      id: 5,
      image: glitter,
      title: "Glitter Glam",
    },

    {
      id: 6,
      image: french,
      title: "French Tips",
    },

    {
      id: 7,
      image: gel2,
      title: "Gel Perfection",
    },

    {
      id: 8,
      image: extension,
      title: "Nail Extensions",
    },
  ];

  return (

    <section
      className="py-16 px-4 md:px-6 bg-[#2b0036]"
    >

      <div className="max-w-7xl mx-auto">

        {/* HEADER */}

        <div className="flex items-center justify-between mb-10">

          <div>

            <p className="uppercase tracking-[5px] text-pink-400 text-sm mb-2">
              Gallery
            </p>

            <h2 className="text-3xl md:text-5xl font-black">
              Nail Art Gallery
            </h2>
          </div>

          {/* DESKTOP BUTTON */}

          <Link
            to="/gallery"
            className="hidden md:flex items-center gap-2 text-pink-400 hover:text-pink-300 transition font-medium"
          >

            View Full Gallery

            <ChevronRight size={18} />
          </Link>
        </div>

        {/* GRID */}

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">

          {galleryImages.slice(0, 4).map((item) => (

            <div
              key={item.id}
              onClick={() => setSelectedImage(item)}
              className="group relative overflow-hidden rounded-[24px] cursor-pointer bg-white/5 border border-pink-500/10"
            >

              {/* IMAGE */}

              <img
                src={item.image}
                alt={item.title}
                className="w-full h-44 md:h-72 object-cover transition duration-500 group-hover:scale-110"
              />

              {/* OVERLAY */}

              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-100"></div>

              {/* TITLE */}

              <div className="absolute bottom-4 left-4">

                <h3 className="font-bold text-sm md:text-lg">
                  {item.title}
                </h3>
              </div>
            </div>
          ))}
        </div>

        {/* MOBILE BUTTON */}

        <div className="flex justify-center mt-8 md:hidden">

          <Link
            to="/gallery"
            className="flex items-center gap-2 bg-gradient-to-r from-pink-500 to-fuchsia-500 px-6 py-3 rounded-full font-semibold shadow-[0_0_25px_#ff1493]"
          >

            View Full Gallery

            <ChevronRight size={18} />
          </Link>
        </div>
      </div>

      {/* IMAGE MODAL */}

      {selectedImage && (

        <div className="fixed inset-0 z-[120] bg-black/80 backdrop-blur-sm flex items-center justify-center px-4">

          {/* CLOSE */}

          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-6 right-6 text-white hover:text-pink-400 transition"
          >
            <X size={34} />
          </button>

          {/* CONTENT */}

          <div className="max-w-4xl w-full">

            <img
              src={selectedImage.image}
              alt={selectedImage.title}
              className="w-full max-h-[80vh] object-contain rounded-[28px] shadow-[0_0_40px_rgba(255,20,147,0.3)]"
            />

            {/* TITLE */}

            <div className="text-center mt-5">

              <h3 className="text-2xl font-black">
                {selectedImage.title}
              </h3>

              <p className="text-pink-400 mt-2">
                Luxury Nail Design
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}