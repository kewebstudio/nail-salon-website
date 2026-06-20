import React, { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";

/* COMPONENTS */
import Navbar from "./components/Navbar";
import ScrollToTop from "./components/ScrollToTop";
import BookingModal from "./components/BookingModal";
import CartSidebar from "./components/CartSidebar";
import WishlistSidebar from "./components/WishlistSidebar";

/* PAGES */
import Home from "./pages/Home";
import ServicesPage from "./pages/ServicesPage";
import Collections from "./pages/Collections";
import GalleryPage from "./pages/GalleryPage";
import ContactPage from "./pages/ContactPage";

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);

  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem("cart");
    return savedCart ? JSON.parse(savedCart) : [];
  });

  const [wishlist, setWishlist] = useState(() => {
    const savedWishlist = localStorage.getItem("wishlist");
    return savedWishlist ? JSON.parse(savedWishlist) : [];
  });

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  const addToCart = (product) => {
    const exists = cart.find(
      (item) => item.id === product.id
    );

    if (exists) {
      setCart(
        cart.map((item) =>
          item.id === product.id
            ? {
                ...item,
                quantity: item.quantity + 1,
              }
            : item
        )
      );
    } else {
      setCart([
        ...cart,
        {
          ...product,
          quantity: 1,
        },
      ]);
    }
  };

  const removeFromCart = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  const increaseQuantity = (id) => {
    setCart(
      cart.map((item) =>
        item.id === id
          ? {
              ...item,
              quantity: item.quantity + 1,
            }
          : item
      )
    );
  };

  const decreaseQuantity = (id) => {
    setCart(
      cart.map((item) =>
        item.id === id
          ? {
              ...item,
              quantity:
                item.quantity > 1
                  ? item.quantity - 1
                  : 1,
            }
          : item
      )
    );
  };

  const addToWishlist = (product) => {
    const exists = wishlist.find(
      (item) => item.id === product.id
    );

    if (!exists) {
      setWishlist([...wishlist, product]);
    }
  };

  const removeFromWishlist = (id) => {
    setWishlist(
      wishlist.filter((item) => item.id !== id)
    );
  };

  return (
    <div className="bg-[#2b0036] text-white min-h-screen overflow-x-hidden">

      <ScrollToTop />

      <Navbar
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen}
        setBookingOpen={setBookingOpen}
        setCartOpen={setCartOpen}
        setWishlistOpen={setWishlistOpen}
        cart={cart}
        wishlist={wishlist}
      />

      <Routes>

        <Route
          path="/"
          element={
            <Home
              setBookingOpen={setBookingOpen}
              setCartOpen={setCartOpen}
              setWishlistOpen={setWishlistOpen}
              addToCart={addToCart}
              addToWishlist={addToWishlist}
            />
          }
        />

        <Route
          path="/services"
          element={
            <ServicesPage
              setBookingOpen={setBookingOpen}
            />
          }
        />

        <Route
          path="/collections"
          element={
            <Collections
              setBookingOpen={setBookingOpen}
              setCartOpen={setCartOpen}
              setWishlistOpen={setWishlistOpen}
              addToCart={addToCart}
              addToWishlist={addToWishlist}
            />
          }
        />

        <Route
          path="/gallery"
          element={
            <GalleryPage
              setBookingOpen={setBookingOpen}
              setCartOpen={setCartOpen}
              setWishlistOpen={setWishlistOpen}
              addToCart={addToCart}
              addToWishlist={addToWishlist}
            />
          }
        />

        <Route
          path="/contact"
          element={
            <ContactPage
              setBookingOpen={setBookingOpen}
            />
          }
        />

      </Routes>

      {bookingOpen && (
        <BookingModal
          setBookingOpen={setBookingOpen}
        />
      )}

      {cartOpen && (
        <CartSidebar
          cart={cart}
          setCartOpen={setCartOpen}
          removeFromCart={removeFromCart}
          increaseQuantity={increaseQuantity}
          decreaseQuantity={decreaseQuantity}
        />
      )}

      {wishlistOpen && (
        <WishlistSidebar
          wishlist={wishlist}
          setWishlistOpen={setWishlistOpen}
          setCartOpen={setCartOpen}
          addToCart={addToCart}
          removeFromWishlist={removeFromWishlist}
        />
      )}
    </div>
  );
}