import React, {
  useState,
} from "react";

import Footer from "../components/Footer";

import {
  Sparkles,
  Crown,
  Gem,
  Star,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

/* IMAGES */

import gel from "../assets/images/nails-gel.jpg";
import acrylic from "../assets/images/arcylic.jpg";
import extension from "../assets/images/nail-extension.jpg";
import bridal from "../assets/images/bridal-1.jpg";
import korean from "../assets/images/korean.jpg";
import cateye from "../assets/images/cat-eye-1.jpg";
import glitter from "../assets/images/glitter.jpg";
import french from "../assets/images/french-nail.jpg";
import chrome from "../assets/images/chrome-1.jpg";

export default function ServicesPage({
  setBookingOpen,
}) {

  /* PAGINATION */

  const [currentPage, setCurrentPage] =
    useState(1);

  const servicesPerPage = 6;

  /* SERVICES */

  const services = [

    {
      id: 1,
      title: "Gel Nails",
      price: "₹1,499",
      image: gel,
      icon: <Sparkles size={18} />,
      description:
        "Elegant glossy gel nail treatments with premium shine and long-lasting finish.",
    },

    {
      id: 2,
      title: "Acrylic Nails",
      price: "₹2,199",
      image: acrylic,
      icon: <Gem size={18} />,
      description:
        "Luxury acrylic nail extensions crafted for durability and glamorous styling.",
    },

    {
      id: 3,
      title: "Nail Extensions",
      price: "₹2,499",
      image: extension,
      icon: <Star size={18} />,
      description:
        "Modern stylish nail extensions for a bold luxury beauty statement.",
    },

    {
      id: 4,
      title: "Bridal Nails",
      price: "₹4,999",
      image: bridal,
      icon: <Crown size={18} />,
      description:
        "Premium bridal nail art designed specially for weddings and occasions.",
    },

    {
      id: 5,
      title: "Korean Glass Nails",
      price: "₹3,299",
      image: korean,
      icon: <Sparkles size={18} />,
      description:
        "Luxury Korean nail designs with elegant glass-like glossy effects.",
    },

    {
      id: 6,
      title: "Cat Eye Nails",
      price: "₹2,899",
      image: cateye,
      icon: <Gem size={18} />,
      description:
        "Magnetic cat eye nail art with luxury shimmer and salon finish.",
    },

    {
      id: 7,
      title: "Glitter Nails",
      price: "₹1,899",
      image: glitter,
      icon: <Sparkles size={18} />,
      description:
        "Luxury glitter nail designs perfect for parties and events.",
    },

    {
      id: 8,
      title: "French Nails",
      price: "₹2,099",
      image: french,
      icon: <Star size={18} />,
      description:
        "Classic French nails with modern elegant styling and finish.",
    },

    {
      id: 9,
      title: "Chrome Nails",
      price: "₹2,499",
      image: chrome,
      icon: <Gem size={18} />,
      description:
        "Premium chrome mirror nails with ultra luxury glossy shine.",
    },
  ];

  /* PAGINATION LOGIC */

  const totalPages = Math.ceil(
    services.length / servicesPerPage
  );

  const startIndex =
    (currentPage - 1) * servicesPerPage;

  const currentServices =
    services.slice(
      startIndex,
      startIndex + servicesPerPage
    );

  return (

    <div className="bg-[#2b0036] text-white min-h-screen overflow-hidden">

      {/* HERO */}

      <section className="relative pt-32 pb-20 px-4 md:px-6 overflow-hidden">

        {/* GLOWS */}

        <div className="absolute top-0 left-0 w-[320px] h-[320px] bg-pink-500/20 blur-[120px] rounded-full"></div>

        <div className="absolute bottom-0 right-0 w-[320px] h-[320px] bg-fuchsia-500/20 blur-[120px] rounded-full"></div>

        <div className="relative z-10 max-w-5xl mx-auto text-center">

          {/* TAG */}

          <div className="inline-flex items-center gap-2 bg-white/5 border border-pink-500/20 rounded-full px-5 py-2 mb-6">

            <Sparkles
              size={16}
              className="text-pink-400"
            />

            <p className="text-sm text-pink-300 tracking-wide">
              Luxury Nail Services
            </p>
          </div>

          {/* TITLE */}

          <h1 className="text-5xl md:text-7xl font-black leading-tight">

            Premium

            <span className="text-pink-400">
              {" "}Beauty Services
            </span>
          </h1>

          {/* TEXT */}

          <p className="text-gray-400 text-base md:text-lg leading-relaxed max-w-3xl mx-auto mt-7">
            Discover luxury nail artistry crafted for glamour,
            elegance, confidence, and modern beauty experiences.
          </p>
        </div>
      </section>

      {/* SERVICES */}

      <section className="pb-20 px-4 md:px-6">

        <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-3 gap-5 md:gap-8">

          {currentServices.map((service) => (

            <div
              key={service.id}
              className="group relative bg-white/5 border border-pink-500/10 rounded-[28px] overflow-hidden hover:-translate-y-2 hover:border-pink-500/40 hover:shadow-[0_0_40px_rgba(255,20,147,0.2)] transition duration-500"
            >

              {/* IMAGE */}

              <div className="overflow-hidden relative">

                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-44 md:h-80 object-cover group-hover:scale-110 transition duration-700"
                />

                {/* OVERLAY */}

                <div className="absolute inset-0 bg-gradient-to-t from-[#2b0036] via-transparent to-transparent"></div>

                {/* PRICE */}

                <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-md border border-pink-500/20 px-4 py-2 rounded-full text-xs md:text-sm font-bold text-pink-300">

                  {service.price}
                </div>
              </div>

              {/* CONTENT */}

              <div className="p-4 md:p-6">

                <div className="flex items-start justify-between gap-3">

                  <div>

                    <h3 className="text-sm md:text-2xl font-black">
                      {service.title}
                    </h3>

                    <p className="text-gray-400 text-xs md:text-sm leading-relaxed mt-3">
                      {service.description}
                    </p>
                  </div>

                  {/* ICON */}

                  <div className="hidden md:flex w-11 h-11 rounded-2xl bg-gradient-to-r from-pink-500 to-fuchsia-500 items-center justify-center shadow-[0_0_25px_#ff1493]">

                    {service.icon}
                  </div>
                </div>

                {/* BUTTONS */}

                <div className="flex gap-3 mt-6">

                  <button
                    onClick={() => setBookingOpen(true)}
                    className="flex-1 bg-gradient-to-r from-pink-500 to-fuchsia-500 hover:scale-[1.02] transition py-3 rounded-full text-xs md:text-sm font-semibold shadow-[0_0_25px_rgba(255,20,147,0.3)]"
                  >
                    Book Service
                  </button>

                  <button
                    className="w-12 rounded-full border border-pink-500/20 bg-white/5 hover:bg-pink-500 transition flex items-center justify-center"
                  >
                    <ArrowRight size={18} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* PAGINATION */}

        <div className="flex items-center justify-center gap-4 mt-14">

          {/* PREVIOUS */}

          <button
            disabled={currentPage === 1}
            onClick={() =>
              setCurrentPage(currentPage - 1)
            }
            className="w-12 h-12 rounded-full border border-pink-500/20 bg-white/5 hover:bg-pink-500 transition disabled:opacity-40 flex items-center justify-center"
          >
            <ChevronLeft size={20} />
          </button>

          {/* PAGE NUMBERS */}

          {[...Array(totalPages)].map((_, index) => (

            <button
              key={index}
              onClick={() =>
                setCurrentPage(index + 1)
              }
              className={`w-11 h-11 rounded-full font-semibold transition ${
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
            disabled={currentPage === totalPages}
            onClick={() =>
              setCurrentPage(currentPage + 1)
            }
            className="w-12 h-12 rounded-full border border-pink-500/20 bg-white/5 hover:bg-pink-500 transition disabled:opacity-40 flex items-center justify-center"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </section>

      {/* PREMIUM BANNER */}

      <section className="px-4 md:px-6 pb-24">

        <div className="max-w-7xl mx-auto bg-gradient-to-r from-pink-500/20 to-fuchsia-500/20 border border-pink-500/20 rounded-[40px] p-8 md:p-14 text-center relative overflow-hidden">

          <div className="absolute inset-0 bg-pink-500/10 blur-[120px]"></div>

          <div className="relative z-10">

            <h2 className="text-3xl md:text-5xl font-black leading-tight">

              Experience Luxury <br />

              Nail Artistry
            </h2>

            <p className="text-gray-300 max-w-2xl mx-auto mt-5 leading-relaxed">
              From elegant bridal nails to premium Korean glass finishes,
              Pink's Nail Bar delivers a modern luxury beauty experience.
            </p>

            <button
              onClick={() => setBookingOpen(true)}
              className="mt-8 bg-gradient-to-r from-pink-500 to-fuchsia-500 hover:scale-105 transition px-8 py-4 rounded-full font-bold shadow-[0_0_35px_#ff1493]"
            >
              Book Appointment
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}