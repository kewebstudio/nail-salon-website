import React from "react";

import {
  X,
  Trash2,
  ShoppingBag,
  Plus,
  Minus,
  CreditCard,
  Smartphone,
  Wallet,
} from "lucide-react";

export default function CartSidebar({
  cart,
  setCartOpen,
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
}) {

  /* TOTAL */

  const total = cart.reduce(
    (acc, item) =>
      acc +
      Number(item.price || 0) *
      Number(item.quantity || 1),
    0
  );

  /* CHECKOUT */

  const handleCheckout = () => {

    setCartOpen(false);

    const paymentWindow = window.open(
      "",
      "_blank"
    );

    paymentWindow.document.write(`
      <html>

        <head>

          <title>Payment Successful</title>

          <style>

            body{
              margin:0;
              height:100vh;
              display:flex;
              justify-content:center;
              align-items:center;
              background:#2b0036;
              font-family:sans-serif;
            }

            .box{
              width:320px;
              background:#3d004d;
              padding:40px;
              border-radius:28px;
              text-align:center;
              box-shadow:0 0 40px rgba(255,20,147,0.4);
            }

            .icon{
              width:80px;
              height:80px;
              margin:auto;
              border-radius:50%;
              background:linear-gradient(135deg,#ff1493,#d946ef);
              display:flex;
              align-items:center;
              justify-content:center;
              font-size:38px;
              color:white;
              margin-bottom:25px;
            }

            h1{
              color:white;
              margin-bottom:10px;
              font-size:30px;
            }

            p{
              color:#d1d5db;
              line-height:1.6;
              font-size:15px;
            }

            .amount{
              margin-top:18px;
              color:#ff4fd8;
              font-size:34px;
              font-weight:bold;
            }

          </style>

        </head>

        <body>

          <div class="box">

            <div class="icon">
              ✓
            </div>

            <h1>
              Payment Successful
            </h1>

            <p>
              Thank you for booking with Pink's Nail Bar
            </p>

            <div class="amount">
              ₹${total.toLocaleString("en-IN")}
            </div>

          </div>

        </body>

      </html>
    `);
  };

  return (

    <>
      {/* OVERLAY */}

      <div
        onClick={() => setCartOpen(false)}
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[110]"
      ></div>

      {/* SIDEBAR */}

      <div className="fixed top-0 right-0 z-[120] w-full sm:w-[420px] h-screen bg-[#2b0036] border-l border-pink-500/20 shadow-[-10px_0_40px_rgba(255,20,147,0.2)] flex flex-col">

        {/* HEADER */}

        <div className="flex items-center justify-between p-5 border-b border-pink-500/20">

          <div className="flex items-center gap-3">

            <div className="w-11 h-11 rounded-full bg-gradient-to-r from-pink-500 to-fuchsia-500 flex items-center justify-center shadow-[0_0_20px_#ff1493]">

              <ShoppingBag size={20} />
            </div>

            <div>

              <h2 className="text-xl font-black">
                Your Cart
              </h2>

              <p className="text-sm text-gray-400">
                {cart.length} Items
              </p>
            </div>
          </div>

          {/* CLOSE */}

          <button
            onClick={() => setCartOpen(false)}
            className="hover:text-pink-400 transition"
          >
            <X size={26} />
          </button>
        </div>

        {/* EMPTY */}

        {cart.length === 0 ? (

          <div className="flex-1 flex flex-col items-center justify-center text-center px-6">

            <div className="w-24 h-24 rounded-full bg-white/5 border border-pink-500/20 flex items-center justify-center mb-6">

              <ShoppingBag
                size={38}
                className="text-pink-400"
              />
            </div>

            <h3 className="text-2xl font-black mb-3">
              Your Cart is Empty
            </h3>

            <p className="text-gray-400 text-sm leading-relaxed max-w-[260px]">
              Add luxury nail collections to your cart.
            </p>

            <button
              onClick={() => setCartOpen(false)}
              className="mt-7 bg-gradient-to-r from-pink-500 to-fuchsia-500 px-7 py-3 rounded-full font-semibold shadow-[0_0_25px_#ff1493]"
            >
              Continue Shopping
            </button>
          </div>

        ) : (

          <>
            {/* ITEMS */}

            <div className="flex-1 overflow-y-auto p-4 space-y-4">

              {cart.map((item) => (

                <div
                  key={item.id}
                  className="bg-white/5 border border-pink-500/10 rounded-3xl p-4 flex gap-4"
                >

                  {/* IMAGE */}

                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-24 h-24 object-cover rounded-2xl"
                  />

                  {/* DETAILS */}

                  <div className="flex-1">

                    <div className="flex justify-between items-start gap-3">

                      <div>

                        <h3 className="font-bold text-base">
                          {item.name}
                        </h3>

                        <p className="text-pink-400 mt-1 font-semibold">
                          ₹{Number(item.price).toLocaleString("en-IN")}
                        </p>
                      </div>

                      {/* DELETE */}

                      <button
                        onClick={() =>
                          removeFromCart(item.id)
                        }
                        className="text-gray-400 hover:text-red-400 transition"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>

                    {/* QUANTITY */}

                    <div className="flex items-center gap-3 mt-5">

                      {/* MINUS */}

                      <button
                        onClick={() =>
                          decreaseQuantity(item.id)
                        }
                        className="w-9 h-9 rounded-full bg-[#450056] border border-pink-500/20 hover:bg-pink-500 transition flex items-center justify-center"
                      >
                        <Minus size={16} />
                      </button>

                      {/* QTY */}

                      <span className="font-semibold text-lg min-w-[20px] text-center">
                        {item.quantity}
                      </span>

                      {/* PLUS */}

                      <button
                        onClick={() =>
                          increaseQuantity(item.id)
                        }
                        className="w-9 h-9 rounded-full bg-[#450056] border border-pink-500/20 hover:bg-pink-500 transition flex items-center justify-center"
                      >
                        <Plus size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* FOOTER */}

            <div className="border-t border-pink-500/20 p-5 bg-[#24002e]">

              {/* TOTAL */}

              <div className="flex justify-between items-center mb-6">

                <h3 className="text-xl font-bold">
                  Total
                </h3>

                <p className="text-3xl font-black text-pink-400">
                  ₹{total.toLocaleString("en-IN")}
                </p>
              </div>

              {/* PAYMENT METHODS */}

              <div className="mb-5">

                <p className="text-sm text-gray-400 mb-3">
                  Payment Method
                </p>

                <div className="grid grid-cols-3 gap-3">

                  {/* GPay */}

                  <button className="bg-white/5 border border-pink-500/20 hover:border-pink-500 transition rounded-2xl py-3 flex flex-col items-center gap-2">

                    <Smartphone
                      size={20}
                      className="text-pink-400"
                    />

                    <span className="text-xs font-medium">
                      GPay
                    </span>
                  </button>

                  {/* CARD */}

                  <button className="bg-white/5 border border-pink-500/20 hover:border-pink-500 transition rounded-2xl py-3 flex flex-col items-center gap-2">

                    <CreditCard
                      size={20}
                      className="text-pink-400"
                    />

                    <span className="text-xs font-medium">
                      Card
                    </span>
                  </button>

                  {/* WALLET */}

                  <button className="bg-white/5 border border-pink-500/20 hover:border-pink-500 transition rounded-2xl py-3 flex flex-col items-center gap-2">

                    <Wallet
                      size={20}
                      className="text-pink-400"
                    />

                    <span className="text-xs font-medium">
                      Wallet
                    </span>
                  </button>
                </div>
              </div>

              {/* CHECKOUT */}

              <button
                onClick={handleCheckout}
                className="w-full bg-gradient-to-r from-pink-500 to-fuchsia-500 hover:scale-[1.02] transition py-4 rounded-2xl font-bold shadow-[0_0_30px_#ff1493]"
              >
                Secure Checkout
              </button>

              {/* CONTINUE */}

              <button
                onClick={() => setCartOpen(false)}
                className="w-full mt-3 border border-pink-500/20 hover:bg-pink-500/10 transition py-4 rounded-2xl"
              >
                Continue Shopping
              </button>
            </div>
          </>
        )}
      </div>
    </>
  );
}