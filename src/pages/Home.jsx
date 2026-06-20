import React from "react";

import Hero from "../components/Hero";
import Services from "../components/Services";
import CollectionsPreview from "../components/CollectionsPreview";
import GalleryPreview from "../components/GalleryPreview";
import Contact from "../components/Contact";
import Footer from "../components/Footer";

export default function Home({
  setBookingOpen,
  setCartOpen,
  setWishlistOpen,
  addToCart,
  addToWishlist,
}) {
  return (
    <div className="pt-20">

      {/* HERO */}
      <Hero
        setBookingOpen={setBookingOpen}
      />

      {/* SERVICES */}
      <Services
        setBookingOpen={setBookingOpen}
      />

      {/* COLLECTIONS PREVIEW */}
      <CollectionsPreview
        setCartOpen={setCartOpen}
        setWishlistOpen={setWishlistOpen}
        addToCart={addToCart}
        addToWishlist={addToWishlist}
      />

      {/* GALLERY PREVIEW */}
      <GalleryPreview />

      {/* CONTACT */}
      <Contact />

      {/* FOOTER */}
      <Footer />

    </div>
  );
}