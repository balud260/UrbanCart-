import React from "react";
import { useNavigate } from "react-router-dom";
import {
  ShoppingBag,
  ArrowRight,
  Sparkles,
  Percent,
  ShieldCheck,
} from "lucide-react";
import hero1 from "../../assets/hero.webp";
import hero2 from "../../assets/hero2.webp";
import hero3 from "../../assets/hero3.jpg";
import hero4 from "../../assets/hero4.webp";
import hero5 from "../../assets/hero5.jpg";

import { useState, useEffect } from "react";

export default function Hero() {
  const heroImages = [hero1, hero2, hero3, hero4, hero5];

  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) =>
        prev === heroImages.length - 1 ? 0 : prev + 1,
      );
    }, 2000);

    return () => clearInterval(timer);
  }, []);

  const navigate = useNavigate();

  return (
    <div
      id="hero-banner"
      className="relative bg-zinc-900 text-white overflow-hidden py-20 border-b border-zinc-800"
    >
      {/* Decorative background shapes */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-orange-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-12 left-1/3 w-80 h-80 bg-zinc-800 rounded-full blur-3xl pointer-events-none" />

      <div
        id="hero-container"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <div
          id="hero-grid"
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
        >
          {/* Text Left side */}
          <div
            id="hero-text-side"
            className="lg:col-span-7 space-y-6 text-center lg:text-left select-none"
          >
            <div
              id="hero-chips"
              className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-orange-600 text-white text-xs font-black uppercase tracking-widest"
            >
              <Sparkles size={13} className="text-white animate-spin" />
              SUMMER COLLECTION IS LIVE
            </div>

            <h1
              id="hero-title"
              className="text-6xl sm:text-7xl lg:text-9xl leading-[0.85] font-black uppercase tracking-tighter mb-6"
            >
              Shop
              <br />
              Smart.
            </h1>

            <p
              id="hero-subtitle"
              className="text-base sm:text-lg text-zinc-400 font-medium max-w-md mx-auto lg:mx-0 leading-relaxed"
            >
              Discover amazing products at unbeatable prices. Curated items for
              the modern urban dweller. Enjoy fast dispatch and verified
              customer care.
            </p>

            <div
              id="hero-cta"
              className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start pt-2"
            >
              <button
                id="hero-shop-button"
                onClick={() => navigate("/products")}
                className="cursor-pointer w-full sm:w-auto inline-flex items-center justify-center gap-2 px-10 py-4 bg-orange-600 hover:bg-orange-700 text-white font-black uppercase tracking-widest text-sm transition-all rounded-3xl shadow-lg shadow-orange-600/10 hover:shadow-orange-700/20"
              >
                Shop Now
                <ArrowRight size={16} strokeWidth={3} />
              </button>

              <button
                id="hero-explore-button"
                onClick={() => navigate("/products")}
                className="cursor-pointer w-full sm:w-auto inline-flex items-center justify-center gap-2 px-10 py-4 bg-zinc-800 hover:bg-zinc-750 border border-zinc-700 hover:border-zinc-500 text-zinc-300 hover:text-white font-black uppercase tracking-widest text-sm transition-all rounded-3xl"
              >
                Browse Brands
              </button>
            </div>

            {/* Quick trust metrics */}
            <div
              id="hero-badges"
              className="grid grid-cols-3 gap-4 pt-8 border-t border-zinc-800 max-w-md mx-auto lg:mx-0 font-mono"
            >
              <div className="text-center lg:text-left">
                <span className="block text-xl font-black text-white">
                  100+
                </span>
                <span className="text-[10px] uppercase font-bold text-zinc-500 tracking-wider">
                  Premium Brands
                </span>
              </div>
              <div className="text-center lg:text-left">
                <span className="block text-xl font-black text-white">
                  15K+
                </span>
                <span className="text-[10px] uppercase font-bold text-zinc-500 tracking-wider">
                  Happy Users
                </span>
              </div>
              <div className="text-center lg:text-left">
                <span className="block text-xl font-black text-white">
                  4.9★
                </span>
                <span className="text-[10px] uppercase font-bold text-zinc-500 tracking-wider">
                  Rating Score
                </span>
              </div>
            </div>
          </div>

          {/* Graphical Right side */}
          <div
            id="hero-graphic-side"
            className="lg:col-span-5 relative w-full flex justify-center"
          >
            <div
              className="
    relative
    w-105
    h-130
    rounded-3xl
    overflow-hidden
    shadow-2xl
    border
    border-zinc-700
  "
            >
              {/* IMAGE */}

              <img
                src={heroImages[currentSlide]}
                alt={`Slide ${currentSlide + 1}`}
                className="
      absolute
      inset-0
      w-full
      h-full
      object-cover
      transition-all
      duration-700
    "
              />

              {/* BLACK GRADIENT OVERLAY */}

              <div
                className="
      absolute
      inset-0
      bg-linear-to-t
      from-black
      via-black/70
      to-transparent
    "
              />

              {/* DOTS */}

              <div
                className="
      absolute
      top-6
      left-1/2
      -translate-x-1/2
      z-30
      flex
      gap-2
    "
              >
                {heroImages.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentSlide(index)}
                    className={`
          h-3
          rounded-full
          transition-all
          ${currentSlide === index ? "bg-orange-600 w-8" : "bg-white/60 w-3"}
        `}
                  />
                ))}
              </div>

              {/* DISCOUNT */}

              <div
                className="
      absolute
      top-5
      right-5
      z-30
      bg-orange-600
      text-white
      px-3
      py-1
      rounded-xl
      text-xs
      font-black
    "
              >
                -20% OFF
              </div>

              {/* CONTENT */}

              <div
                className="
      absolute
      bottom-0
      left-0
      right-0
      z-20
      p-8
      text-center
    "
              >
                <p
                  className="
        text-xs
        tracking-[4px]
        uppercase
        text-zinc-300
        font-bold
      "
                >
                  TECH SERIES
                </p>

                <h2
                  className="
        text-5xl
        font-black
        text-white
        mt-3
      "
                >
                  iPhone 14 Pro
                </h2>

                <p
                  className="
        text-orange-500
        text-4xl
        font-black
        mt-2
      "
                >
                  $999.00
                </p>

                <div
                  className="
        mt-6
        inline-flex
        items-center
        gap-2
        bg-black/50
        backdrop-blur-md
        px-6
        py-3
        rounded-full
        border
        border-white/10
      "
                >
                  <span
                    className="
          h-2
          w-2
          rounded-full
          bg-orange-500
        "
                  />

                  <span
                    className="
          text-xs
          text-white
          font-semibold
        "
                  >
                    99.8% ON-TIME DELIVERY
                  </span>
                </div>
              </div>
            </div>{" "}
          </div>
        </div>
      </div>
    </div>
  );
}
