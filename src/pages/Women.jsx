
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FaSearch } from "react-icons/fa";

import Navbar from "../components/Navbar";
import { getFrontendSubcategories } from "../api/subcategoryAPI";

const DEFAULT_IMAGES = {
  "T-Shirts":
    "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=1200&auto=format&fit=crop",
  Lowers:
    "https://images.unsplash.com/photo-1506629905607-d9d297d9949a?q=80&w=1200&auto=format&fit=crop",
  "Night Suits":
    "https://images.unsplash.com/photo-1485462537746-965f33f7f6a7?q=80&w=1200&auto=format&fit=crop",
  Shorts:
    "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?q=80&w=1200&auto=format&fit=crop",
  Capris:
    "https://images.unsplash.com/photo-1506629905607-d9d297d9949a?q=80&w=1200&auto=format&fit=crop",
  "Swimming Costumes":
    "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200&auto=format&fit=crop",
  "Co-Ord Sets":
    "https://images.unsplash.com/photo-1496747611176-843222e1e57c?q=80&w=1200&auto=format&fit=crop",
  "UGs (Innerwear)":
    "https://images.unsplash.com/photo-1485462537746-965f33f7f6a7?q=80&w=1200&auto=format&fit=crop",
  Jeans:
    "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=1200&auto=format&fit=crop",
  Jeggings:
    "https://images.unsplash.com/photo-1506629905607-d9d297d9949a?q=80&w=1200&auto=format&fit=crop",
  Palazzos:
    "https://images.unsplash.com/photo-1496747611176-843222e1e57c?q=80&w=1200&auto=format&fit=crop",
  "Cargo Pants":
    "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=1200&auto=format&fit=crop",
  "Cotton Pants":
    "https://images.unsplash.com/photo-1506629905607-d9d297d9949a?q=80&w=1200&auto=format&fit=crop",
  "Flare Pants":
    "https://images.unsplash.com/photo-1496747611176-843222e1e57c?q=80&w=1200&auto=format&fit=crop",
  "Relax Pants":
    "https://images.unsplash.com/photo-1506629905607-d9d297d9949a?q=80&w=1200&auto=format&fit=crop",
  "Yoga Pants":
    "https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=1200&auto=format&fit=crop",
  "Gym Lowers":
    "https://images.unsplash.com/photo-1518310383802-640c2de311b2?q=80&w=1200&auto=format&fit=crop",
  "Gym T-Shirts":
    "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=1200&auto=format&fit=crop",
  Socks:
    "https://images.unsplash.com/photo-1586350977771-b3b0abd50c82?q=80&w=1200&auto=format&fit=crop",
  Handkerchiefs:
    "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?q=80&w=1200&auto=format&fit=crop",
  Umbrellas:
    "https://images.unsplash.com/photo-1534270804882-6b5048b1c1fc?q=80&w=1200&auto=format&fit=crop",
  Raincoats:
    "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1200&auto=format&fit=crop",
};

export default function Women() {
  const [search, setSearch] = useState("");
  const [womenCategories, setWomenCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchWomenCategories = async () => {
      try {
        const response = await getFrontendSubcategories("Women");

        const data = response.data?.subcategories || [];

        setWomenCategories(
          data.map((subcategory) => ({
            ...subcategory,
            image:
              subcategory.image ||
              DEFAULT_IMAGES[subcategory.name] ||
              DEFAULT_IMAGES["T-Shirts"],
          }))
        );
      } catch (error) {
        console.error(
          "Women subcategories error:",
          error.response?.data || error.message
        );

        setWomenCategories([]);
      } finally {
        setLoading(false);
      }
    };

    fetchWomenCategories();
  }, []);

  const filteredCategories = womenCategories.filter((category) =>
    category.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#faf9f6] text-[#30362c]">
      <Navbar variant="page" />

      {/* HERO SECTION */}
      <section className="mx-auto max-w-[1440px] px-4 pt-6 sm:px-8 sm:pt-10 lg:px-12">
        <div className="relative min-h-[390px] overflow-hidden bg-[#e8e5dc] sm:min-h-[500px] lg:min-h-[570px]">
          <img
            src="https://images.unsplash.com/photo-1496747611176-843222e1e57c?q=80&w=1800&auto=format&fit=crop"
            alt="Women's fashion collection"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />

          <div className="absolute inset-0 bg-gradient-to-r from-[#171b16]/75 via-[#171b16]/30 to-transparent" />

          <div className="relative flex min-h-[390px] flex-col justify-center px-7 py-12 text-white sm:min-h-[500px] sm:px-14 lg:min-h-[570px] lg:px-20">
            <p className="mb-5 text-[10px] font-semibold uppercase tracking-[5px] text-[#e2d8c8] sm:text-xs">
              OGY / The Women's Edit
            </p>

            <h1 className="max-w-3xl font-serif text-6xl font-normal leading-[0.95] tracking-tight sm:text-8xl lg:text-[112px]">
              WOMEN<span className="text-[#c4b79c]">.</span>
            </h1>

            <p className="mt-7 max-w-md text-sm leading-7 text-white/85 sm:text-base">
              Express yourself. Own your style.
              Discover effortless fashion made for every version of you.
            </p>

            <a
              href="#women-categories"
              className="mt-9 inline-flex w-fit items-center gap-5 border border-white/70 px-6 py-3 text-[10px] font-semibold uppercase tracking-[2px] transition duration-300 hover:bg-white hover:text-[#30362c]"
            >
              Explore Collection
              <span className="text-base">↗</span>
            </a>
          </div>

          <div className="absolute bottom-5 right-6 hidden text-[10px] uppercase tracking-[3px] text-white/80 sm:block">
            Style that speaks
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="mx-auto max-w-[1440px] px-5 pb-8 pt-14 sm:px-8 sm:pb-12 sm:pt-20 lg:px-12">
        <div className="flex flex-col justify-between gap-5 border-b border-[#e4e1da] pb-8 sm:flex-row sm:items-end">
          <div>
            <p className="mb-3 text-[10px] font-semibold uppercase tracking-[3px] text-[#8a806d]">
              Find your everyday style
            </p>

            <h2 className="font-serif text-4xl font-normal tracking-tight sm:text-5xl lg:text-6xl">
              Made for Her<span className="text-[#a66b4f]">.</span>
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-7 text-[#77766f]">
            From timeless essentials to contemporary styles, explore a
            collection designed to make every moment yours.
          </p>
        </div>
      </section>

      {/* SEARCH BAR */}
      <section className="mx-auto max-w-[1440px] px-5 pb-4 sm:px-8 lg:px-12">
        <div className="flex items-center border border-[#e4e1da] bg-white px-5 py-4 transition duration-300 focus-within:border-[#5e6450] sm:max-w-xl">
          <FaSearch className="shrink-0 text-sm text-[#77766f]" />

          <input
            id="searchInput"
            type="text"
            placeholder="Search women's categories..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-transparent px-4 text-sm text-[#30362c] outline-none placeholder:text-[#99958d]"
          />

          {search && (
            <button
              type="button"
              onClick={() => setSearch("")}
              className="text-xs uppercase tracking-wider text-[#77766f] transition hover:text-[#30362c]"
            >
              Clear
            </button>
          )}
        </div>
      </section>

      {/* CATEGORIES */}
      <section
        id="women-categories"
        className="mx-auto max-w-[1440px] px-5 pb-20 pt-12 sm:px-8 sm:pb-28 sm:pt-16 lg:px-12"
      >
        <div className="mb-8 flex items-end justify-between border-b border-[#e4e1da] pb-5 sm:mb-10">
          <div>
            <p className="mb-2 text-[10px] font-semibold uppercase tracking-[3px] text-[#8a806d]">
              Curated for you
            </p>

            <h2 className="font-serif text-3xl font-normal sm:text-4xl">
              Shop by Category
            </h2>
          </div>

          <span className="pb-1 text-xs text-[#77766f]">
            {loading
              ? "Loading..."
              : `${filteredCategories.length} Categories`}
          </span>
        </div>

        {loading ? (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 lg:gap-7">
            {Array.from({ length: 8 }).map((_, index) => (
              <div key={index} className="animate-pulse">
                <div className="aspect-[3/4] bg-[#eeece5]" />
                <div className="mt-4 h-4 w-2/3 bg-[#eeece5]" />
                <div className="mt-3 h-3 w-1/3 bg-[#eeece5]" />
              </div>
            ))}
          </div>
        ) : filteredCategories.length === 0 ? (
          <div className="border border-[#e4e1da] bg-white px-5 py-16 text-center sm:py-24">
            <p className="mb-3 text-[10px] font-semibold uppercase tracking-[3px] text-[#8a806d]">
              Nothing here
            </p>

            <h2 className="font-serif text-3xl font-normal text-[#30362c]">
              No category found
            </h2>

            <p className="mt-3 text-sm text-[#77766f]">
              Try searching with a different category name.
            </p>

            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                className="mt-6 border border-[#30362c] px-6 py-3 text-[10px] font-semibold uppercase tracking-[2px] transition hover:bg-[#30362c] hover:text-white"
              >
                Clear Search
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-x-4 gap-y-9 sm:grid-cols-3 sm:gap-x-6 sm:gap-y-12 lg:grid-cols-4 lg:gap-x-7">
            {filteredCategories.map((category, index) => (
              <Link
                key={category._id}
                to={`/women/products/${encodeURIComponent(category.name)}`}
                className="group block"
              >
                <div className="relative aspect-[3/4] overflow-hidden bg-[#eeece5]">
                  <img
                    src={category.image}
                    alt={category.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-black/0 transition duration-500 group-hover:bg-black/10" />

                  <div className="absolute bottom-3 right-3 flex h-9 w-9 translate-y-2 items-center justify-center rounded-full bg-[#faf9f6] text-[#30362c] opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                    <span className="text-lg">↗</span>
                  </div>
                </div>

                <div className="flex items-start justify-between gap-2 border-b border-[#e4e1da] py-4">
                  <div>
                    <p className="mb-1 text-[9px] font-medium uppercase tracking-[2px] text-[#a19b90]">
                      {String(index + 1).padStart(2, "0")} / WOMEN
                    </p>

                    <h3 className="font-serif text-base font-normal text-[#30362c] transition-colors duration-300 group-hover:text-[#8a6049] sm:text-xl">
                      {category.name}
                    </h3>
                  </div>

                  <span className="mt-4 shrink-0 text-sm text-[#77766f] transition-transform duration-300 group-hover:translate-x-1 group-hover:text-[#30362c]">
                    →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* BOTTOM EDITORIAL STRIP */}
      <section className="bg-[#30362c] px-5 py-14 text-center text-[#faf9f6] sm:px-8 sm:py-20">
        <p className="mb-4 text-[10px] font-medium uppercase tracking-[4px] text-[#c4b79c]">
          The OGY Collection
        </p>

        <h2 className="font-serif text-3xl font-normal leading-tight sm:text-5xl">
          Less ordinary. More you.
        </h2>

        <p className="mx-auto mt-5 max-w-md text-xs leading-6 text-white/65 sm:text-sm">
          Find the pieces that reflect your personality and make every day
          your own.
        </p>

        <a
          href="#women-categories"
          className="mt-8 inline-block border border-[#c4b79c] px-7 py-3 text-[10px] font-semibold uppercase tracking-[2px] text-[#faf9f6] transition duration-300 hover:bg-[#c4b79c] hover:text-[#30362c]"
        >
          Explore Categories
        </a>
      </section>
    </div>
  );
}
