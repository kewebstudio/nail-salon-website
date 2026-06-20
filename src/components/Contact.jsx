import React from "react";

import {
  Phone,
  Mail,
  MapPin,
  Send,
} from "lucide-react";

import {
  FaInstagram,
  FaWhatsapp,
} from "react-icons/fa";

import { MdEmail } from "react-icons/md";

export default function Contact() {
  return (
    <section
      id="contact"
      className="py-10 md:py-14 px-4 md:px-6 bg-gradient-to-b from-[#2b0036] to-[#24002e]"
    >
      <div className="max-w-7xl mx-auto">

        {/* TITLE */}

        <div className="text-center mb-8 md:mb-12">

          <p className="uppercase tracking-[5px] text-pink-400 text-sm mb-3">
            Contact
          </p>

          <h2 className="text-3xl md:text-5xl font-black">
            Let's Talk Beauty
          </h2>

          <p className="text-gray-400 mt-3 max-w-2xl mx-auto text-sm md:text-base">
            Book appointments, enquire about services, or connect with Pink's
            Nail Bar anytime.
          </p>

        </div>

        {/* MAIN GRID */}

        <div className="grid lg:grid-cols-2 gap-6 md:gap-8 items-start">

          {/* LEFT SIDE */}

          <div className="space-y-4">

            {/* PHONE */}

            <div className="bg-white/5 border border-pink-500/20 rounded-2xl p-4 backdrop-blur-xl">

              <div className="flex items-center gap-3">

                <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-pink-500 to-fuchsia-500 flex items-center justify-center">
                  <Phone size={20} />
                </div>

                <div>
                  <p className="text-gray-400 text-xs">
                    Phone Number
                  </p>

                  <h3 className="font-bold">
                    +91 9876543210
                  </h3>
                </div>

              </div>

            </div>

            {/* EMAIL */}

            <div className="bg-white/5 border border-pink-500/20 rounded-2xl p-4 backdrop-blur-xl">

              <div className="flex items-center gap-3">

                <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-pink-500 to-fuchsia-500 flex items-center justify-center">
                  <Mail size={20} />
                </div>

                <div>
                  <p className="text-gray-400 text-xs">
                    Email Address
                  </p>

                  <h3 className="font-bold break-all text-sm md:text-base">
                    pinksnailbar@gmail.com
                  </h3>
                </div>

              </div>

            </div>

            {/* LOCATION */}

            <div className="bg-white/5 border border-pink-500/20 rounded-2xl p-4 backdrop-blur-xl">

              <div className="flex items-center gap-3">

                <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-pink-500 to-fuchsia-500 flex items-center justify-center">
                  <MapPin size={20} />
                </div>

                <div>
                  <p className="text-gray-400 text-xs">
                    Location
                  </p>

                  <h3 className="font-bold">
                    Hyderabad, India
                  </h3>
                </div>

              </div>

            </div>

            {/* SOCIALS */}

            <div className="bg-white/5 border border-pink-500/20 rounded-2xl p-4 backdrop-blur-xl">

              <h3 className="font-bold mb-4">
                Connect With Us
              </h3>

              <div className="flex gap-4">

                <a
                  href="https://wa.me/919876543210"
                  target="_blank"
                  rel="noreferrer"
                  className="w-12 h-12 rounded-full bg-[#25D366] flex items-center justify-center text-white text-xl hover:scale-110 transition"
                >
                  <FaWhatsapp />
                </a>

                <a
                  href="https://instagram.com/pinksnailbar"
                  target="_blank"
                  rel="noreferrer"
                  className="w-12 h-12 rounded-full bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500 flex items-center justify-center text-white text-xl hover:scale-110 transition"
                >
                  <FaInstagram />
                </a>

                <a
                  href="mailto:pinksnailbar@gmail.com"
                  className="w-12 h-12 rounded-full bg-red-500 flex items-center justify-center text-white text-xl hover:scale-110 transition"
                >
                  <MdEmail />
                </a>

              </div>

            </div>

          </div>

          {/* RIGHT SIDE FORM */}

          <form className="bg-white/5 border border-pink-500/20 rounded-3xl p-5 md:p-7 backdrop-blur-xl">

            <div className="space-y-4">

              <div>

                <label className="text-sm text-pink-300 block mb-2">
                  Full Name
                </label>

                <input
                  type="text"
                  placeholder="Enter your name"
                  className="w-full bg-[#450056] border border-pink-500/20 rounded-xl p-3 md:p-4 outline-none focus:border-pink-500 transition"
                />

              </div>

              <div>

                <label className="text-sm text-pink-300 block mb-2">
                  Phone Number
                </label>

                <input
                  type="tel"
                  placeholder="Enter your number"
                  className="w-full bg-[#450056] border border-pink-500/20 rounded-xl p-3 md:p-4 outline-none focus:border-pink-500 transition"
                />

              </div>

              <div>

                <label className="text-sm text-pink-300 block mb-2">
                  Message
                </label>

                <textarea
                  rows="4"
                  placeholder="Write your message..."
                  className="w-full bg-[#450056] border border-pink-500/20 rounded-xl p-3 md:p-4 outline-none focus:border-pink-500 transition"
                ></textarea>

              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-pink-500 to-fuchsia-500 hover:scale-[1.02] transition py-3 md:py-4 rounded-2xl font-bold shadow-[0_0_30px_#ff1493] flex items-center justify-center gap-2"
              >
                <Send size={18} />
                Send Enquiry
              </button>

            </div>

          </form>

        </div>

      </div>
    </section>
  );
}