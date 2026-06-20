import React from "react";

import {
  X,
  Heart,
  ShoppingCart,
  Trash2,
} from "lucide-react";

import { useNavigate } from "react-router-dom";

export default function WishlistSidebar({
  wishlist,
  setWishlistOpen,
  setCartOpen,
  addToCart,
  removeFromWishlist,
}) {

  const navigate = useNavigate();

  /* MOVE ALL TO CART */

  const moveAllToCart = () => {

    wishlist.forEach((item) => {

      addToCart({
        ...item,
        quantity: 1,
      });
    });

    setWishlistOpen(false);

    setCartOpen(true);
  };

  return (

    <>
      {/* OVERLAY */}

      <div
        onClick={() => setWishlistOpen(false)}
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[110]"
      ></div>

      {/* SIDEBAR */}

      <div className="fixed top-0 left-0 z-[120] w-full sm:w-[400px] h-screen bg-[#2b0036] border-r border-pink-500/20 shadow-[10px_0_40px_rgba(255,20,147,0.2)] flex flex-col">

        {/* HEADER */}

        <div className="flex items-center justify-between p-5 border-b border-pink-500/20">

          <div className="flex items-center gap-3">

            <div className="w-11 h-11 rounded-full bg-gradient-to-r from-pink-500 to-fuchsia-500 flex items-center justify-center shadow-[0_0_20px_#ff1493]">

              <Heart size={20} />
            </div>

            <div>

              <h2 className="text-xl font-black">
                Wishlist
              </h2>

              <p className="text-sm text-gray-400">
                {wishlist.length} Saved Items
              </p>
            </div>
          </div>

          {/* CLOSE */}

          <button
            onClick={() => setWishlistOpen(false)}
            className="hover:text-pink-400 transition"
          >
            <X size={26} />
          </button>
        </div>

        {/* EMPTY STATE */}

        {wishlist.length === 0 ? (

          <div className="flex-1 flex flex-col items-center justify-center text-center px-6">

            <div className="w-24 h-24 rounded-full bg-white/5 border border-pink-500/20 flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(255,20,147,0.2)]">

              <Heart
                size={38}
                className="text-pink-400"
              />
            </div>

            <h3 className="text-2xl font-black mb-3">
              Your Wishlist is Empty
            </h3>

            <p className="text-gray-400 text-sm leading-relaxed max-w-[260px]">
              Save your favorite nail products and luxury beauty collections here.
            </p>

            <button
              onClick={() => {

                setWishlistOpen(false);

                navigate("/collections");
              }}
              className="mt-7 inline-block bg-gradient-to-r from-pink-500 to-fuchsia-500 hover:scale-105 transition px-7 py-3 rounded-full font-semibold shadow-[0_0_25px_#ff1493]"
            >
              Explore Products
            </button>
          </div>

        ) : (

          <>
            {/* ITEMS */}

            <div className="flex-1 overflow-y-auto p-4 space-y-4">

              {wishlist.map((item) => (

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

                        <h3 className="font-bold text-base leading-tight">
                          {item.name}
                        </h3>

                        <p className="text-pink-400 mt-1 font-semibold">
                          ₹{item.price}
                        </p>
                      </div>

                      {/* DELETE */}

                      <button
                        onClick={() => removeFromWishlist(item.id)}
                        className="text-gray-400 hover:text-red-400 transition"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>

                    {/* BUTTONS */}

                    <div className="flex gap-3 mt-4">

                      {/* ADD TO CART */}

                      <button
                        onClick={() => {

                          addToCart({
                            ...item,
                            quantity: 1,
                          });

                          setCartOpen(true);

                          setTimeout(() => {
                            removeFromWishlist(item.id);
                          }, 200);
                        }}
                        className="flex-1 bg-gradient-to-r from-pink-500 to-fuchsia-500 hover:scale-[1.02] transition py-2.5 rounded-full text-sm font-semibold shadow-[0_0_20px_rgba(255,20,147,0.3)] flex items-center justify-center gap-2"
                      >
                        <ShoppingCart size={16} />

                        Add Cart
                      </button>

                      {/* REMOVE */}

                      <button
                        onClick={() => removeFromWishlist(item.id)}
                        className="w-11 rounded-full border border-pink-500/20 bg-white/5 hover:bg-red-500 transition flex items-center justify-center"
                      >
                        <Heart
                          size={18}
                          className="fill-white"
                        />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* FOOTER */}

            <div className="border-t border-pink-500/20 p-5 bg-[#24002e]">

              <button
                onClick={moveAllToCart}
                className="w-full bg-gradient-to-r from-pink-500 to-fuchsia-500 hover:scale-[1.02] transition py-4 rounded-2xl font-bold shadow-[0_0_30px_#ff1493]"
              >
                Move All To Cart
              </button>

              <button
                onClick={() => setWishlistOpen(false)}
                className="w-full mt-3 border border-pink-500/20 hover:bg-pink-500/10 transition py-4 rounded-2xl"
              >
                Continue Browsing
              </button>
            </div>
          </>
        )}
      </div>
    </>
  );
}