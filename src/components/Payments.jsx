import React from "react";

import {
  Smartphone,
  ShieldCheck,
  BadgeCheck,
} from "lucide-react";

export default function Payments() {
  return (
    <section className="py-14 px-4 md:px-6 bg-[#3a014e]">

      <div className="max-w-6xl mx-auto">

        {/* HEADER */}

        <div className="text-center mb-12">

          <p className="uppercase tracking-[5px] text-pink-400 text-sm mb-3">
            Payments
          </p>

          <h2 className="text-3xl md:text-5xl font-black">
            Secure Payment Options
          </h2>

          <p className="text-gray-300 mt-4 max-w-2xl mx-auto">
            Fast, secure and easy online payments for appointments and beauty
            products.
          </p>
        </div>

        {/* PAYMENT OPTIONS */}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">

          {/* GPAY */}

          <div className="bg-white/5 border border-pink-500/20 rounded-[28px] p-6 backdrop-blur-xl hover:-translate-y-1 hover:shadow-[0_0_30px_rgba(255,20,147,0.25)] transition">

            <div className="flex items-center justify-between">

              <div>

                <h3 className="text-2xl font-bold">
                  Google Pay
                </h3>

                <p className="text-gray-400 mt-2">
                  Fast UPI payments using GPay.
                </p>
              </div>

              <div className="w-14 h-14 rounded-2xl bg-gradient-to-r from-pink-500 to-fuchsia-500 flex items-center justify-center shadow-[0_0_25px_#ff1493]">

                <Smartphone size={26} />
              </div>
            </div>
          </div>

          {/* PHONEPE */}

          <div className="bg-white/5 border border-pink-500/20 rounded-[28px] p-6 backdrop-blur-xl hover:-translate-y-1 hover:shadow-[0_0_30px_rgba(255,20,147,0.25)] transition">

            <div className="flex items-center justify-between">

              <div>

                <h3 className="text-2xl font-bold">
                  PhonePe
                </h3>

                <p className="text-gray-400 mt-2">
                  Easy and secure PhonePe checkout.
                </p>
              </div>

              <div className="w-14 h-14 rounded-2xl bg-gradient-to-r from-pink-500 to-fuchsia-500 flex items-center justify-center shadow-[0_0_25px_#ff1493]">

                <Smartphone size={26} />
              </div>
            </div>
          </div>

          {/* PAYTM */}

          <div className="bg-white/5 border border-pink-500/20 rounded-[28px] p-6 backdrop-blur-xl hover:-translate-y-1 hover:shadow-[0_0_30px_rgba(255,20,147,0.25)] transition">

            <div className="flex items-center justify-between">

              <div>

                <h3 className="text-2xl font-bold">
                  Paytm
                </h3>

                <p className="text-gray-400 mt-2">
                  Smooth Paytm wallet & UPI payments.
                </p>
              </div>

              <div className="w-14 h-14 rounded-2xl bg-gradient-to-r from-pink-500 to-fuchsia-500 flex items-center justify-center shadow-[0_0_25px_#ff1493]">

                <Smartphone size={26} />
              </div>
            </div>
          </div>
        </div>

        {/* SECURITY */}

        <div className="grid md:grid-cols-2 gap-5 mt-8">

          {/* SECURE */}

          <div className="bg-white/5 border border-pink-500/20 rounded-[28px] p-6 flex items-center gap-5">

            <div className="w-14 h-14 rounded-2xl bg-gradient-to-r from-pink-500 to-fuchsia-500 flex items-center justify-center shadow-[0_0_25px_#ff1493]">

              <ShieldCheck size={28} />
            </div>

            <div>

              <h3 className="text-xl font-bold">
                Secure Transactions
              </h3>

              <p className="text-gray-400 mt-2">
                Your payments are encrypted and completely secure.
              </p>
            </div>
          </div>

          {/* VERIFIED */}

          <div className="bg-white/5 border border-pink-500/20 rounded-[28px] p-6 flex items-center gap-5">

            <div className="w-14 h-14 rounded-2xl bg-gradient-to-r from-pink-500 to-fuchsia-500 flex items-center justify-center shadow-[0_0_25px_#ff1493]">

              <BadgeCheck size={28} />
            </div>

            <div>

              <h3 className="text-xl font-bold">
                Verified Payments
              </h3>

              <p className="text-gray-400 mt-2">
                Trusted UPI and wallet payment systems supported.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}