
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

import Navbar from "../components/Navbar";
import { API_URL } from "../utils/apiUrl";

export default function Brands() {
  const [brands, setBrands] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const fetchBrands = async () => {
      try {
        const res = await fetch(`${API_URL}/brands`);
        const data = await res.json();

        setBrands(data.brands || []);
      } catch (error) {
        console.log("Brand Fetch Error:", error);
      }
    };

    fetchBrands();
  }, []);

  const sliderBrands = brands.filter((brand) => brand.bannerImage);

  useEffect(() => {
    if (sliderBrands.length === 0) {
      setCurrentIndex(0);
      return;
    }

    if (currentIndex >= sliderBrands.length) {
      setCurrentIndex(0);
    }

    const interval = setInterval(() => {
      setCurrentIndex((prev) =>
        prev >= sliderBrands.length - 1 ? 0 : prev + 1
      );
    }, 5000);

    return () => clearInterval(interval);
  }, [sliderBrands.length, currentIndex]);

  const selectedBanner = sliderBrands[currentIndex];

  return (
    <div className="min-h-screen bg-[#faf9f6] text-[#30362c] overflow-hidden">

      {/* NAVBAR */}
      <Navbar variant="page" />

      {/* HERO SECTION */}
      {selectedBanner ? (
        <section className="relative h-[400px] sm:h-[500px] lg:h-[560px] overflow-hidden rounded-b-[30px] sm:rounded-b-[45px] bg-[#30362c]">

          {/* BLURRED BACKGROUND - FILLS EXTRA IMAGE SPACE */}
          <img
            src={selectedBanner.bannerImage}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-cover scale-110 blur-2xl opacity-50"
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
          />

          {/* MAIN BANNER IMAGE - COMPLETE IMAGE VISIBLE */}
          <img
            src={selectedBanner.bannerImage}
            alt={`${selectedBanner.name} collection`}
            className="absolute inset-0 z-10 w-full h-full object-contain p-2 sm:p-4 transition-all duration-700"
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
          />

          {/* IMAGE OVERLAY */}
          <div className="absolute inset-0 z-20 bg-gradient-to-r from-black/65 via-black/35 to-black/10 pointer-events-none" />

          {/* HERO CONTENT */}
          <div className="absolute inset-0 z-30 flex flex-col justify-center px-6 sm:px-12 lg:px-20">

            <p className="text-[#e5c7a9] uppercase tracking-[3px] sm:tracking-[5px] text-[10px] sm:text-xs font-semibold">
              Premium Brand Collection
            </p>

            <h1
              className="text-4xl sm:text-6xl lg:text-7xl font-serif mt-5 leading-tight max-w-3xl"
              style={{
                color: selectedBanner.nameColor || "#ffffff",
                textShadow: "0 3px 15px rgba(0,0,0,0.5)",
              }}
            >
              {selectedBanner.name}
            </h1>

            <p className="text-[#f0ede7] mt-5 max-w-xl text-sm sm:text-base leading-7">
              {selectedBanner.tagline ||
                `Discover premium collections and trending products from ${selectedBanner.name}`}
            </p>

            <Link
              to={`/brand/${selectedBanner.name}`}
              className="mt-8 inline-flex items-center justify-center bg-[#faf9f6] text-[#30362c] px-8 py-3.5 rounded-full w-fit min-w-[165px] text-sm font-semibold tracking-wide hover:bg-[#30362c] hover:text-white transition-all duration-300 shadow-lg"
            >
              Explore Collection
              <span className="ml-3 text-lg">→</span>
            </Link>

          </div>

          {/* SLIDER DOTS */}
          <div className="absolute z-40 bottom-7 sm:bottom-9 left-1/2 -translate-x-1/2 flex items-center gap-3">

            {sliderBrands.map((brand, index) => (
              <button
                key={brand._id}
                onClick={() => setCurrentIndex(index)}
                aria-label={`Show ${brand.name} banner`}
                className={`rounded-full transition-all duration-300 ${
                  currentIndex === index
                    ? "w-9 h-2.5 bg-white"
                    : "w-2.5 h-2.5 bg-white/50 hover:bg-white"
                }`}
              />
            ))}

          </div>
        </section>
      ) : (
        <section className="h-[220px] sm:h-[350px] bg-[#30362c] text-white flex flex-col items-center justify-center rounded-b-[30px] sm:rounded-b-[45px] px-4 text-center">

          <p className="text-[#d2b79b] uppercase tracking-[4px] text-xs mb-4">
            Discover Our Collections
          </p>

          <h1 className="text-4xl sm:text-6xl font-serif">
            Brand Collection
          </h1>

          <div className="w-16 h-[2px] bg-[#b78c6a] mt-6" />

        </section>
      )}

      {/* TOP BRANDS */}
      <section className="px-4 sm:px-8 lg:px-14 py-12 sm:py-16 lg:py-20">

        <div className="text-center mb-8 sm:mb-12">

          <p className="text-[#a66b4f] uppercase tracking-[3px] text-[10px] sm:text-xs font-semibold mb-3">
            Discover Your Favourites
          </p>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-[#30362c]">
            Top Brands
          </h2>

          <div className="w-14 h-[2px] bg-[#b78c6a] mx-auto mt-5" />

          <p className="text-[#85847c] text-sm sm:text-base mt-4">
            Explore the brands you love, all in one place
          </p>

        </div>

        {brands.length === 0 ? (
          <p className="text-[#85847c] text-center py-8">
            No brands added yet.
          </p>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-5 lg:gap-6">

            {brands.map((brand) => (
              <Link
                key={brand._id}
                to={`/brand/${brand.name}`}
                className="group bg-white border border-[#e8e5dd] rounded-xl sm:rounded-2xl py-5 sm:py-7 px-3 text-sm sm:text-base font-semibold text-center text-[#30362c] hover:bg-[#30362c] hover:text-white hover:border-[#30362c] hover:-translate-y-1 hover:shadow-lg transition-all duration-300"
              >
                <span className="font-serif text-base sm:text-lg">
                  {brand.name}
                </span>

                <span className="block w-6 h-[1px] bg-[#b78c6a] mx-auto mt-3 group-hover:bg-white transition-all" />

              </Link>
            ))}

          </div>
        )}

      </section>

      {/* TRENDING BRAND COLLECTIONS */}
      <section className="px-4 sm:px-8 lg:px-14 pb-14 sm:pb-20 lg:pb-24">

        {/* SECTION HEADING */}
        <div className="text-center mb-9 sm:mb-12">

          <p className="text-[#a66b4f] uppercase tracking-[3px] text-[10px] sm:text-xs font-semibold mb-3">
            Handpicked For You
          </p>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-[#30362c]">
            Trending Brand Collections
          </h2>

          <div className="w-14 h-[2px] bg-[#b78c6a] mx-auto mt-5" />

          <p className="text-[#85847c] mt-4 text-sm sm:text-base max-w-xl mx-auto leading-7">
            Discover premium fashion, cosmetics and lifestyle brands
            with collections curated for your everyday style.
          </p>

        </div>

        {/* BRAND CARDS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 lg:gap-7">

          {brands.map((brand) => (
            <Link
              key={brand._id}
              to={`/brand/${brand.name}`}
              className="brand-card group min-w-0 bg-white rounded-2xl sm:rounded-3xl border border-[#e4e1da] overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >

              {/* FIXED-SIZE BRAND IMAGE AREA */}
              <div className="brand-logo-area relative w-full aspect-[4/3] flex items-center justify-center overflow-hidden bg-[#f1efe9]">

                {/* BRAND IMAGE - AUTOMATIC FIT */}
                {brand.brandImage ? (
                  <img
                    src={brand.brandImage}
                    alt={`${brand.name} logo`}
                    loading="lazy"
                    className="brand-logo absolute inset-0 w-full h-full object-contain p-6 sm:p-8 transition-transform duration-500 group-hover:scale-105"
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                  />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center px-4">
                    <span className="text-2xl sm:text-3xl font-serif text-[#a66b4f] text-center">
                      {brand.name}
                    </span>
                  </div>
                )}

                {/* SUBTLE BOTTOM OVERLAY */}
                <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/30 to-transparent pointer-events-none" />

                {/* BRAND NAME */}
                <div className="absolute inset-x-0 bottom-0 flex items-center justify-center p-4 pointer-events-none">

                  <h3
                    className="brand-overlay-name text-xl sm:text-2xl font-serif text-center"
                    style={{
                      color: brand.nameColor || "#ffffff",
                      textShadow: "0 2px 10px rgba(0,0,0,0.65)",
                    }}
                  >
                    {brand.name}
                  </h3>

                </div>

              </div>

              {/* BRAND DETAILS */}
              <div className="p-5 sm:p-6">

                <div className="flex items-center justify-between gap-2">

                  <h3 className="text-lg sm:text-xl font-serif text-[#30362c] truncate">
                    {brand.name}
                  </h3>

                  <span className="text-[#a66b4f] text-xl flex-shrink-0">
                    ↗
                  </span>

                </div>

                <p className="text-[#85847c] text-sm mt-3 leading-6 line-clamp-2 min-h-12">
                  {brand.tagline || "Premium Collection"}
                </p>

                <div className="pt-5 mt-4 border-t border-[#eeeae3]">

                  <span className="inline-flex items-center justify-center bg-[#30362c] text-white text-xs sm:text-sm font-semibold tracking-wide px-5 py-3 rounded-full group-hover:bg-[#a66b4f] transition-all duration-300">
                    View Products
                    <span className="ml-2">→</span>
                  </span>

                </div>

              </div>

            </Link>
          ))}

        </div>

      </section>

      {/* FOOTER */}
      <footer className="bg-[#30362c] text-white px-5 sm:px-8 lg:px-14 pt-12 sm:pt-16 pb-7 rounded-t-[30px] sm:rounded-t-[45px]">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-9 lg:gap-12">

          {/* BRAND INFORMATION */}
          <div>

            <h2 className="text-3xl sm:text-4xl font-serif tracking-[5px]">
              OGY
            </h2>

            <div className="w-12 h-[2px] bg-[#b78c6a] mt-4" />

            <p className="text-[#c5c5b9] mt-5 leading-8 text-sm">
              Explore premium fashion brands, beauty essentials and
              trending products. Discover collections that complement
              your everyday style.
            </p>

          </div>

          {/* CATEGORIES */}
          <div>

            <h3 className="text-lg sm:text-xl font-serif mb-5">
              Categories
            </h3>

            <div className="space-y-3 text-[#c5c5b9] text-sm">

              <p className="hover:text-white transition cursor-pointer">
                Fashion
              </p>

              <p className="hover:text-white transition cursor-pointer">
                Beauty
              </p>

              <p className="hover:text-white transition cursor-pointer">
                Sports
              </p>

              <p className="hover:text-white transition cursor-pointer">
                Lifestyle
              </p>

            </div>

          </div>

          {/* SUPPORT */}
          <div>

            <h3 className="text-lg sm:text-xl font-serif mb-5">
              Support
            </h3>

            <div className="space-y-3 text-[#c5c5b9] text-sm">

              <p className="hover:text-white transition cursor-pointer">
                Help Center
              </p>

              <p className="hover:text-white transition cursor-pointer">
                Shipping
              </p>

              <p className="hover:text-white transition cursor-pointer">
                Returns
              </p>

              <p className="hover:text-white transition cursor-pointer">
                Contact
              </p>

            </div>

          </div>

          {/* NEWSLETTER */}
          <div>

            <h3 className="text-lg sm:text-xl font-serif mb-5">
              Newsletter
            </h3>

            <p className="text-[#c5c5b9] text-sm mb-4 leading-6">
              Stay updated with our latest collections and offers.
            </p>

            <input
              type="email"
              placeholder="Enter email"
              className="w-full px-5 py-3.5 rounded-xl bg-white/10 border border-white/20 text-white placeholder:text-[#c5c5b9] outline-none focus:border-[#b78c6a] transition"
            />

            <button className="w-full bg-[#faf9f6] text-[#30362c] py-3.5 rounded-xl mt-4 font-semibold text-sm hover:bg-[#b78c6a] hover:text-white transition-all duration-300">
              Subscribe
            </button>

          </div>

        </div>

        {/* COPYRIGHT */}
        <div className="border-t border-white/15 mt-12 pt-6 text-center text-[#c5c5b9] text-xs sm:text-sm">
          © 2026 OGY. All Rights Reserved.
        </div>

      </footer>

    </div>
  );
}
