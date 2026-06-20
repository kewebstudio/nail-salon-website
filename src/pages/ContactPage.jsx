import React from "react";

import Footer from "../components/Footer";

import {
  Phone,
  MapPin,
  Send,
  ArrowLeft,
} from "lucide-react";

import { FaInstagram } from "react-icons/fa";

import { useNavigate } from "react-router-dom";

export default function ContactPage() {

  const navigate = useNavigate();

  return (

    <div className="bg-[#2b0036] text-white min-h-screen">

      {/* HERO */}

      <section className="pt-24 pb-10 px-4 md:px-6 relative">

        {/* GLOW */}

        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[320px] h-[320px] bg-pink-500/20 blur-[120px] rounded-full"></div>

        <div className="relative z-10 max-w-3xl mx-auto">

          {/* TOP BAR */}

          <div className="flex items-center mb-8">

            {/* BACK BUTTON */}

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
              Contact
            </p>

            <h1 className="text-4xl md:text-6xl font-black leading-tight">

              Let's Talk

              <span className="text-pink-400">
                {" "}Beauty
              </span>
            </h1>

            <p className="text-gray-400 mt-6 leading-relaxed max-w-2xl mx-auto">
              Book appointments, enquire about services,
              or connect with Pink's Nail Bar anytime.
            </p>
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}

      <section className="pb-20 px-4 md:px-6">

        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-8 md:gap-10 items-start">

          {/* LEFT SIDE */}

          <div className="space-y-5">

            {/* PHONE */}

            <div className="bg-white/5 border border-pink-500/20 rounded-[28px] p-5 md:p-6 backdrop-blur-xl">

              <div className="flex items-center gap-4">

                <div className="w-14 h-14 rounded-2xl bg-gradient-to-r from-pink-500 to-fuchsia-500 flex items-center justify-center shadow-[0_0_25px_rgba(255,20,147,0.3)]">

                  <Phone size={24} />
                </div>

                <div>

                  <p className="text-gray-400 text-sm">
                    Phone Number
                  </p>

                  <h3 className="text-lg md:text-xl font-bold mt-1">
                    +91 9876543210
                  </h3>
                </div>
              </div>
            </div>

            {/* INSTAGRAM */}

            <div className="bg-white/5 border border-pink-500/20 rounded-[28px] p-5 md:p-6 backdrop-blur-xl">

              <div className="flex items-center gap-4">

                <div className="w-14 h-14 rounded-2xl bg-gradient-to-r from-pink-500 to-fuchsia-500 flex items-center justify-center shadow-[0_0_25px_rgba(255,20,147,0.3)]">

                  <FaInstagram size={24} />
                </div>

                <div>

                  <p className="text-gray-400 text-sm">
                    Instagram
                  </p>

                  <h3 className="text-lg md:text-xl font-bold mt-1">
                    @pinksnailbar
                  </h3>
                </div>
              </div>
            </div>

            {/* LOCATION */}

            <div className="bg-white/5 border border-pink-500/20 rounded-[28px] p-5 md:p-6 backdrop-blur-xl">

              <div className="flex items-center gap-4">

                <div className="w-14 h-14 rounded-2xl bg-gradient-to-r from-pink-500 to-fuchsia-500 flex items-center justify-center shadow-[0_0_25px_rgba(255,20,147,0.3)]">

                  <MapPin size={24} />
                </div>

                <div>

                  <p className="text-gray-400 text-sm">
                    Location
                  </p>

                  <h3 className="text-lg md:text-xl font-bold mt-1">
                    Hyderabad, India
                  </h3>
                </div>
              </div>
            </div>

            {/* MAP */}

            <div className="overflow-hidden rounded-[28px] border border-pink-500/20 h-[240px] md:h-[260px]">

              <iframe
                title="map"
                src="https://maps.google.com/maps?q=Hyderabad&t=&z=13&ie=UTF8&iwloc=&output=embed"
                className="w-full h-full"
                loading="lazy"
              ></iframe>
            </div>
          </div>

          {/* RIGHT FORM */}

          <form className="bg-white/5 border border-pink-500/20 rounded-[32px] p-5 md:p-8 backdrop-blur-xl">

            <h2 className="text-2xl md:text-3xl font-black mb-2">
              Send Enquiry
            </h2>

            <p className="text-gray-400 mb-8 text-sm md:text-base">
              We’ll get back to you shortly.
            </p>

            <div className="space-y-5">

              {/* NAME */}

              <div>

                <label className="text-sm text-pink-300 block mb-2">
                  Full Name
                </label>

                <input
                  type="text"
                  placeholder="Enter your name"
                  className="w-full bg-[#450056] border border-pink-500/20 rounded-2xl p-4 outline-none focus:border-pink-500 transition"
                />
              </div>

              {/* PHONE */}

              <div>

                <label className="text-sm text-pink-300 block mb-2">
                  Phone Number
                </label>

                <input
                  type="tel"
                  placeholder="Enter your number"
                  className="w-full bg-[#450056] border border-pink-500/20 rounded-2xl p-4 outline-none focus:border-pink-500 transition"
                />
              </div>

              {/* MESSAGE */}

              <div>

                <label className="text-sm text-pink-300 block mb-2">
                  Message
                </label>

                <textarea
                  rows="6"
                  placeholder="Write your message..."
                  className="w-full bg-[#450056] border border-pink-500/20 rounded-2xl p-4 outline-none focus:border-pink-500 transition resize-none"
                ></textarea>
              </div>

              {/* BUTTON */}

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-pink-500 to-fuchsia-500 hover:scale-[1.02] transition py-4 rounded-2xl font-bold shadow-[0_0_30px_#ff1493] flex items-center justify-center gap-2"
              >
                <Send size={18} />

                Send Enquiry
              </button>
            </div>
          </form>
        </div>
      </section>

      <Footer />
    </div>
  );
}