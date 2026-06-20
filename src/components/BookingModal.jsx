import React, { useState } from "react";

import {
  X,
  Calendar,
  ArrowLeft,
  CheckCircle2,
} from "lucide-react";

export default function BookingModal({ setBookingOpen }) {

  const [bookingSuccess, setBookingSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    setBookingSuccess(true);

    setTimeout(() => {
      setBookingOpen(false);
      setBookingSuccess(false);
    }, 2500);
  };

  return (
    <div className="fixed inset-0 z-[100] bg-black/70 backdrop-blur-sm flex items-center justify-center px-4 py-6 overflow-y-auto">

      {/* MODAL */}

      <div className="relative w-full max-w-md bg-[#2b0036] border border-pink-500/20 rounded-[28px] p-5 md:p-6 shadow-[0_0_60px_rgba(255,20,147,0.35)]">

        {/* TOP BAR */}

        <div className="flex items-center justify-between mb-5">

          {/* BACK BUTTON */}

          <button
            onClick={() => setBookingOpen(false)}
            className="flex items-center gap-2 text-pink-400 hover:text-pink-300 transition text-sm"
          >

            <ArrowLeft size={18} />

            Back

          </button>

          {/* CLOSE */}

          <button
            onClick={() => setBookingOpen(false)}
            className="text-white hover:text-pink-400 transition"
          >
            <X size={24} />
          </button>

        </div>

        {/* SUCCESS */}

        {bookingSuccess ? (

          <div className="py-16 text-center">

            <div className="flex justify-center mb-5">

              <div className="w-20 h-20 rounded-full bg-green-500/20 flex items-center justify-center">

                <CheckCircle2
                  size={50}
                  className="text-green-400"
                />

              </div>

            </div>

            <h2 className="text-3xl font-black">
              Booking Request Sent
            </h2>

            <p className="text-gray-400 mt-3">
              We'll contact you shortly to confirm your appointment.
            </p>

          </div>

        ) : (

          <>
            {/* ICON */}

            <div className="flex justify-center mb-4">

              <div className="w-14 h-14 rounded-full bg-gradient-to-r from-pink-500 to-fuchsia-500 flex items-center justify-center shadow-[0_0_25px_#ff1493]">

                <Calendar size={26} />

              </div>

            </div>

            {/* TITLE */}

            <h2 className="text-2xl md:text-3xl font-black text-center">
              Book Appointment
            </h2>

            <p className="text-center text-gray-400 mt-2 mb-6 text-sm">
              Quick & easy luxury nail booking
            </p>

            {/* FORM */}

            <form
              onSubmit={handleSubmit}
              className="space-y-4"
            >

              {/* NAME */}

              <div>

                <label className="text-sm text-pink-300 block mb-2">
                  Full Name
                </label>

                <input
                  type="text"
                  required
                  placeholder="Enter your name"
                  className="w-full bg-[#450056] border border-pink-500/20 rounded-xl p-3 outline-none focus:border-pink-500 transition text-sm"
                />

              </div>

              {/* PHONE */}

              <div>

                <label className="text-sm text-pink-300 block mb-2">
                  Phone Number
                </label>

                <input
                  type="tel"
                  required
                  placeholder="Enter your number"
                  className="w-full bg-[#450056] border border-pink-500/20 rounded-xl p-3 outline-none focus:border-pink-500 transition text-sm"
                />

              </div>

              {/* SERVICE */}

              <div>

                <label className="text-sm text-pink-300 block mb-2">
                  Select Service
                </label>

                <select className="w-full bg-[#450056] border border-pink-500/20 rounded-xl p-3 outline-none focus:border-pink-500 transition text-sm">

                  <option>Gel Nails</option>

                  <option>Acrylic Nails</option>

                  <option>Nail Extensions</option>

                  <option>Bridal Nails</option>

                  <option>Luxury Spa</option>

                </select>

              </div>

              {/* DATE + TIME */}

              <div className="grid grid-cols-2 gap-3">

                <div>

                  <label className="text-sm text-pink-300 block mb-2">
                    Date
                  </label>

                  <input
                    type="date"
                    required
                    className="w-full bg-[#450056] border border-pink-500/20 rounded-xl p-3 outline-none focus:border-pink-500 transition text-sm"
                  />

                </div>

                <div>

                  <label className="text-sm text-pink-300 block mb-2">
                    Time
                  </label>

                  <input
                    type="time"
                    required
                    className="w-full bg-[#450056] border border-pink-500/20 rounded-xl p-3 outline-none focus:border-pink-500 transition text-sm"
                  />

                </div>

              </div>

              {/* NOTES */}

              <div>

                <label className="text-sm text-pink-300 block mb-2">
                  Additional Notes
                </label>

                <textarea
                  rows="3"
                  placeholder="Special requests..."
                  className="w-full bg-[#450056] border border-pink-500/20 rounded-xl p-3 outline-none focus:border-pink-500 transition text-sm resize-none"
                ></textarea>

              </div>

              {/* BUTTON */}

              <button
                type="submit"
                className="w-full mt-2 bg-gradient-to-r from-pink-500 to-fuchsia-500 hover:scale-[1.02] transition py-3.5 rounded-xl font-bold shadow-[0_0_25px_#ff1493]"
              >

                Send Booking Request

              </button>

            </form>
          </>
        )}
      </div>
    </div>
  );
}