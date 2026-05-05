import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";

import { Autoplay, Pagination } from "swiper/modules";
import { FaSearch, FaShoppingCart, FaUser } from "react-icons/fa";
import { Link } from "react-router-dom";

// IMAGES
import img1 from "./assets/exterior.jpg";
import img2 from "./assets/dining1.jpg";
import img3 from "./assets/dining2.jpg";
import img4 from "./assets/floor-seating.jpg";
import img5 from "./assets/lounge.jpg";

import biryaniImg from "./assets/chickenbiriyani.jpg";
import butterChickenImg from "./assets/butterchicken.jpg";
import garlicnaanImg from "./assets/garlicnaan.jpg";

const specials = [
  {
    name: "Biryani",
    desc: "Delicious and authentic taste",
    img: biryaniImg,
  },
  {
    name: "Butter Chicken",
    desc: "Delicious and authentic taste",
    img: butterChickenImg,
  },
  {
    name: "Butter Naan",
    desc: "Delicious and authentic taste",
    img: garlicnaanImg,
  },
];

const slides = [
  {
    title: "Welcome to Hungry Island",
    highlight: "Premium Dining",
    desc: "Experience authentic ambiance and delicious cuisine.",
    img: img1,
  },
  {
    title: "Elegant Interiors",
    highlight: "Comfort & Style",
    desc: "Designed for unforgettable dining moments.",
    img: img2,
  },
  {
    title: "Spacious Seating",
    highlight: "Relax & Enjoy",
    desc: "Perfect place for family and friends.",
    img: img3,
  },
  {
    title: "Traditional Dining",
    highlight: "Cultural Experience",
    desc: "Authentic floor seating experience.",
    img: img4,
  },
  {
    title: "Modern Lounge",
    highlight: "Chill & Dine",
    desc: "A cozy space for casual hangouts.",
    img: img5,
  },
];

export default function App() {
  return (
    <div className="font-sans">

      {/* NAVBAR */}
      <div className="fixed top-0 left-0 w-full z-50 bg-black/80 backdrop-blur-md px-4 md:px-8 py-3 flex items-center justify-between">

        {/* 🔥 UPDATED PREMIUM LOGO */}
        <h1 className="text-lg md:text-xl font-semibold tracking-wide">
  <span className="
    bg-gradient-to-r from-[#ff4d4d] to-[#b30000]
    bg-clip-text text-transparent
    drop-shadow-[0_0_10px_rgba(255,0,0,0.5)]
  ">
    Hungry
  </span>{" "}
  <span className="
    bg-gradient-to-r from-[#f8e3a1] via-[#ffd84d] to-[#e6b800]
    bg-clip-text text-transparent
    drop-shadow-[0_0_12px_rgba(255,215,0,0.6)]
  ">
    Island
  </span>
</h1>

        {/* MENU */}
<div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-200">
  <Link to="/" className="hover:text-[#e6b84c] transition">Home</Link>
  <Link to="/menu" className="hover:text-[#e6b84c] transition">Menu</Link>
  <Link to="#" className="hover:text-[#e6b84c] transition">Reserve</Link>
  <Link to="#" className="hover:text-[#e6b84c] transition">Contact</Link>
</div>

        {/* ICONS */}
        <div className="flex items-center gap-5 text-gray-200 text-lg">
          <FaSearch className="cursor-pointer hover:text-[#e6b84c] transition" />
          <FaShoppingCart className="cursor-pointer hover:text-[#e6b84c] transition" />
          <FaUser className="cursor-pointer hover:text-[#e6b84c] transition" />
        </div>
      </div>

      {/* HERO CAROUSEL */}
      <Swiper
        modules={[Autoplay, Pagination]}
        autoplay={{ delay: 3000 }}
        pagination={{ clickable: true }}
        loop={true}
        speed={1000}
        className="h-[80vh] md:h-screen"
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            <div
              className="h-full bg-cover bg-center relative"
              style={{ backgroundImage: `url(${slide.img})` }}
            >

              {/* OVERLAY */}
              <div className="absolute inset-0 
                bg-gradient-to-r 
                from-black/90 
                via-[#2a0f0f]/75 
                to-[#3a1a12]/40">
              </div>

              {/* CONTENT */}
              <div className="relative z-10 h-full flex flex-col justify-center px-4 sm:px-6 md:px-20 max-w-3xl text-white">

                <h1 className="text-2xl sm:text-3xl md:text-6xl leading-[1.2] font-[Prata] tracking-wide">

                  <span className="text-white drop-shadow-[0_0_18px_rgba(255,255,255,0.35)]">
                    {slide.title}
                  </span>

                  <br />

                  <span className="
                    bg-gradient-to-r from-[#f8e3a1] via-[#e6b84c] to-[#b8892d]
                    bg-clip-text text-transparent
                    drop-shadow-[0_0_25px_rgba(230,184,76,0.6)]
                  ">
                    {slide.highlight}
                  </span>

                </h1>

                <p className="mt-3 text-sm sm:text-base text-gray-300 drop-shadow-[0_0_6px_rgba(255,255,255,0.2)]">
                  {slide.desc}
                </p>

                <div className="mt-4 flex flex-col sm:flex-row gap-3">

                  <button className="
                    bg-gradient-to-r from-[#e6b84c] to-[#c9972e]
                    text-black px-5 py-2 rounded-lg font-semibold
                    shadow-[0_0_25px_rgba(230,184,76,0.6)]
                    hover:shadow-[0_0_40px_rgba(230,184,76,0.9)]
                    transition duration-300
                  ">
                    Order Now
                  </button>

                  <button className="border border-white px-5 py-2 rounded-lg hover:bg-white hover:text-black transition">
                    Book Table
                  </button>
                </div>

                {/* STATS */}
                <div className="grid grid-cols-3 gap-4 mt-6 text-xs sm:text-sm">
                  <div>
                    <h2 className="text-lg font-bold text-[#e6b84c]">150+</h2>
                    <p className="text-gray-400">Dishes</p>
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-[#e6b84c]">10K+</h2>
                    <p className="text-gray-400">Guests</p>
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-[#e6b84c]">4.8★</h2>
                    <p className="text-gray-400">Rating</p>
                  </div>
                </div>

              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* MENU */}
      <div className="bg-[#0f0f0f] text-white py-12 px-4 md:px-8">
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-8 text-[#e6b84c]">
          Today's Specials
        </h2>
        <div className="grid md:grid-cols-3 gap-6 mt-10">
  {specials.map((item, i) => (
    <div
      key={i}
      className="bg-[#121212] rounded-xl overflow-hidden shadow-lg"
    >
      {/* IMAGE */}
      <img
        src={item.img}
        alt={item.name}
        className="w-full h-48 object-cover"
      />

      {/* CONTENT */}
      <div className="p-5">
        <h3 className="text-[#d4af37] font-semibold text-lg">
          {item.name}
        </h3>

        <p className="text-gray-400 text-sm mt-1">
          {item.desc}
        </p>

        <button className="
          mt-4 px-4 py-2 rounded-md
          bg-[#d4af37] text-black font-medium
          hover:scale-105 transition
        ">
          Order Now
        </button>
      </div>
    </div>
  ))}
</div>
        {/* <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {["Biryani", "Butter Chicken", "Tandoori"].map((item, i) => (
            <div
              key={i}
              className="bg-[#1a1a1a] rounded-xl overflow-hidden hover:scale-105 transition"
            >
              <img
                src={img2}
                alt={item}
                className="w-full h-40 sm:h-48 object-cover"
              /> */}

              {/* <div className="p-4">
                <h3 className="text-lg font-bold text-[#e6b84c]">{item}</h3>
                <p className="text-gray-400 text-sm">
                  Delicious and authentic taste
                </p>
                <button className="mt-3 bg-gradient-to-r from-[#e6b84c] to-[#c9972e] text-black px-4 py-2 rounded">
                  Order Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div> */}

      {/* TESTIMONIAL */}
      <div className="bg-black text-white py-12 px-4 text-center">
        <h2 className="text-2xl md:text-3xl font-bold mb-6 text-[#e6b84c]">
          What Customers Say
        </h2>

        <p className="text-gray-300 italic text-sm md:text-base">
          “Amazing ambiance and delicious food. Highly recommended!”
        </p>
        <h4 className="mt-3 font-bold text-[#e6b84c]">— Happy Customer</h4>
      </div>

      {/* FOOTER */}
      <div className="bg-[#111] text-gray-400 py-6 text-center text-sm">
        <p>© 2026 Hungry Island Restaurant</p>
      </div>

    </div>
    </div>
  );
}