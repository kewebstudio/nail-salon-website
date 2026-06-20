import React from "react";

import {
  Sparkles,
  ArrowRight,
} from "lucide-react";

import { Link } from "react-router-dom";

/* IMAGES */

import gel from "../assets/images/nails-gel.jpg";
import acrylic from "../assets/images/arcylic.jpg";
import extension from "../assets/images/nail-extension.jpg";
import bridal from "../assets/images/bridal-1.jpg";
import korean from "../assets/images/korean.jpg";
import cateye from "../assets/images/cat-eye-1.jpg";
import glitter from "../assets/images/glitter.jpg";
import french from "../assets/images/french-nail.jpg";

export default function Services({ setBookingOpen }) {

  const services = [
    {
      title: "Gel Nails",
      price: "₹1,499",
      image: gel,
      description:
        "Elegant glossy gel nail treatments with premium finish.",
    },

    {
      title: "Acrylic Nails",
      price: "₹2,199",
      image: acrylic,
      description:
        "Luxury acrylic nail extensions with long-lasting beauty.",
    },

    {
      title: "Nail Extensions",
      price: "₹2,499",
      image: extension,
      description:
        "Modern stylish nail extensions for a glamorous look.",
    },

    {
      title: "Bridal Nails",
      price: "₹4,999",
      image: bridal,
      description:
        "Premium bridal nail art designed for your special day.",
    },

    {
      title: "Korean Nails",
      price: "₹2,899",
      image: korean,
      description:
        "Luxury Korean glass nail art with elegant modern styling.",
    },

    {
      title: "Cat Eye Nails",
      price: "₹1,999",
      image: cateye,
      description:
        "Trendy cat eye magnetic nail art with luxury shine.",
    },

    {
      title: "Glitter Nails",
      price: "₹1,699",
      image: glitter,
      description:
        "Premium glitter nail styling for glamorous occasions.",
    },

    {
      title: "French Nails",
      price: "₹1,799",
      image: french,
      description:
        "Classic French nail designs with elegant luxury finish.",
    },
  ];

  return (

    <section
      id="services"
      className="py-16 px-4 md:px-6 bg-[#2b0036]"
    >

      <div className="max-w-7xl mx-auto">

        {/* HEADER */}

        <div className="flex items-center justify-between mb-12">

          <div>

            <p className="uppercase tracking-[5px] text-pink-400 text-sm mb-2">
              Services
            </p>

            <h2 className="text-3xl md:text-5xl font-black leading-tight">
              Premium Nail Services
            </h2>

            <p className="text-gray-400 mt-4 max-w-xl text-sm md:text-base">
              Experience luxury nail treatments crafted for elegance,
              glamour, beauty, and modern fashion styling.
            </p>
          </div>

          {/* DESKTOP BUTTON */}

          <Link
            to="/services"
            className="hidden md:flex items-center gap-2 bg-gradient-to-r from-pink-500 to-fuchsia-500 hover:scale-105 transition px-6 py-3 rounded-full font-semibold shadow-[0_0_25px_#ff1493]"
          >

            View All Services

            <ArrowRight size={18} />
          </Link>
        </div>

        {/* SERVICES GRID */}

        <div className="grid grid-cols-2 gap-4 md:gap-6">

          {services.slice(0, 4).map((service, index) => (

            <div
              key={index}
              className="group bg-white/5 border border-pink-500/20 rounded-[28px] overflow-hidden backdrop-blur-xl hover:-translate-y-2 hover:shadow-[0_0_35px_rgba(255,20,147,0.25)] transition duration-300"
            >

              {/* IMAGE */}

              <div className="overflow-hidden relative">

                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-40 md:h-56 object-cover group-hover:scale-110 transition duration-700"
                />

                {/* OVERLAY */}

                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent"></div>

                {/* PRICE */}

                <div className="absolute bottom-3 left-3 bg-pink-500/90 backdrop-blur-md px-3 py-1 rounded-full text-xs md:text-sm font-semibold shadow-[0_0_20px_rgba(255,20,147,0.5)]">
                  {service.price}
                </div>
              </div>

              {/* CONTENT */}

              <div className="p-3 md:p-5">

                {/* TOP */}

                <div className="flex items-start justify-between gap-3">

                  <div>

                    <h3 className="text-sm md:text-xl font-bold leading-tight">
                      {service.title}
                    </h3>
                  </div>

                  {/* ICON */}

                  <div className="hidden md:flex w-11 h-11 rounded-2xl bg-gradient-to-r from-pink-500 to-fuchsia-500 items-center justify-center shadow-[0_0_20px_#ff1493]">

                    <Sparkles size={18} />
                  </div>
                </div>

                {/* DESCRIPTION */}

                <p className="text-gray-400 text-xs md:text-sm leading-relaxed mt-3 min-h-[60px]">
                  {service.description}
                </p>

                {/* BUTTON */}

                <button
                  onClick={() => setBookingOpen(true)}
                  className="w-full mt-4 bg-gradient-to-r from-pink-500 to-fuchsia-500 hover:scale-[1.02] transition py-2.5 md:py-3 rounded-full text-sm md:text-base font-semibold shadow-[0_0_25px_rgba(255,20,147,0.35)]"
                >
                  Book Appointment
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* MOBILE BUTTON */}

        <div className="flex justify-center mt-10">

          <Link
            to="/services"
            className="flex items-center gap-2 bg-gradient-to-r from-pink-500 to-fuchsia-500 px-6 py-3 rounded-full font-semibold shadow-[0_0_25px_#ff1493]"
          >

            View All Services

            <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}