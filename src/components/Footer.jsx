import React from "react";

import logo from "../assets/images/logo.jpg";

import {
  FaInstagram,
  FaWhatsapp,
} from "react-icons/fa";

import { MdEmail } from "react-icons/md";

export default function Footer() {
  return (
    <footer className="bg-[#24002e] border-t border-pink-500/20">

      <div className="max-w-7xl mx-auto px-6 py-12">

        <div className="flex flex-col items-center text-center">

          {/* LOGO */}

          <img
            src={logo}
            alt="Pink's Nail Bar"
            className="w-20 h-20 rounded-full border-2 border-pink-500 object-cover shadow-[0_0_25px_#ff1493]"
          />

          {/* TITLE */}

          <h2 className="mt-5 text-3xl font-black text-pink-400">
            Pink's Nail Bar
          </h2>

          <p className="text-gray-400 mt-2">
            Luxury Nail Art • Beauty • Glamour
          </p>

          {/* CONTACT INFO */}

          <div className="mt-8 flex flex-wrap justify-center gap-4">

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
              href="mailto:info@pinksnailbar.com"
              className="w-12 h-12 rounded-full bg-red-500 flex items-center justify-center text-white text-xl hover:scale-110 transition"
            >
              <MdEmail />
            </a>

          </div>

          {/* CONTACT DETAILS */}

          <div className="mt-8 space-y-2 text-gray-400">

            <p>📞 +91 98765 43210</p>

            <p>✉️ info@pinksnailbar.com</p>

            <p>📍 Sainikpuri, Hyderabad</p>

          </div>

          {/* COPYRIGHT */}

          <div className="mt-10 pt-6 border-t border-pink-500/20 w-full">

            <p className="text-sm text-gray-500">
              © 2026 Pink's Nail Bar. All Rights Reserved.
            </p>

          </div>

        </div>

      </div>

    </footer>
  );
}