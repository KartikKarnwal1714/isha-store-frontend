
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FaSearch, FaArrowRight } from "react-icons/fa";

import Navbar from "../components/Navbar";
import { getFrontendSubcategories } from "../api/subcategoryAPI";

const DEFAULT_IMAGES = {
  Earrings:
    "https://images.unsplash.com/photo-1635767798638-3e25273a8236?q=80&w=1200&auto=format&fit=crop",
  Necklaces:
    "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=1200&auto=format&fit=crop",
  Chains:
    "https://images.unsplash.com/photo-1611652022419-a9419f74343d?q=80&w=1200&auto=format&fit=crop",
  Bangles:
    "https://images.unsplash.com/photo-1617038220319-276d3cfab638?q=80&w=1200&auto=format&fit=crop",
  Bracelets:
    "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=1200&auto=format&fit=crop",
  Rings:
    "https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=1200&auto=format&fit=crop",
  Anklets:
    "https://images.unsplash.com/photo-1617038220319-276d3cfab638?q=80&w=1200&auto=format&fit=crop",
  "Hair Accessories":
    "https://images.unsplash.com/photo-1522337660859-02fbefca4702?q=80&w=1200&auto=format&fit=crop",
};

export default function Jewellery() {
  const [search, setSearch] = useState("");
  const [jewelleryCategories, setJewelleryCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchJewelleryCategories = async () => {
      try {
        const response =
          await getFrontendSubcategories("Jewellery");

        const data = response.data?.subcategories || [];

        setJewelleryCategories(
          data.map((subcategory) => ({
            ...subcategory,
            image:
              subcategory.image ||
              DEFAULT_IMAGES[subcategory.name] ||
              DEFAULT_IMAGES["Earrings"],
          }))
        );
      } catch (error) {
        console.error(
          "Jewellery subcategories error:",
          error.response?.data || error.message
        );

        setJewelleryCategories([]);
      } finally {
        setLoading(false);
      }
    };

    fetchJewelleryCategories();
  }, []);

  const filteredCategories = jewelleryCategories.filter((category) =>
    category.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#faf9f6]">
      <Navbar variant="page" />

      {/* Hero Section */}
      <section className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 sm:pt-10">
        <div className="group relative h-[320px] overflow-hidden rounded-2xl sm:h-[430px] lg:h-[500px]">
          <img
            src="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=1400&auto=format&fit=crop"
            alt="Elegant jewellery collection"
            className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
          />

          <div className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/25 to-transparent" />

          <div className="absolute inset-0 flex items-center px-6 sm:px-12 lg:px-16">
            <div className="max-w-xl">
              <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.35em] text-[#e2d6bd] sm:text-xs">
                The Art of Adornment
              </p>

              <h1 className="font-serif text-5xl leading-tight tracking-wide text-white sm:text-6xl lg:text-8xl">
                Jewellery
              </h1>

              <p className="mt-4 max-w-md text-sm leading-7 text-white/85 sm:text-base">
                Discover timeless details and beautiful pieces that make
                every moment a little more special.
              </p>

              <a
                href="#jewellery-categories"
                className="mt-7 inline-flex items-center gap-3 rounded-full bg-[#faf9f6] px-6 py-3 text-xs font-semibold uppercase tracking-wider text-[#30362c] transition hover:bg-[#e9ebdf]"
              >
                Explore Collection
                <FaArrowRight />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Search Section */}
      <section className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 sm:pt-14">
        <div className="mx-auto flex max-w-2xl items-center rounded-full border border-[#e4e1da] bg-white px-5 py-3.5 shadow-sm transition focus-within:border-[#8b9278]">
          <FaSearch className="shrink-0 text-[#5e6450]" />

          <input
            id="jewellerySearch"
            type="text"
            placeholder="Search jewellery categories..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-transparent px-4 text-sm text-[#30362c] outline-none placeholder:text-[#99978f]"
          />

          {search && (
            <button
              type="button"
              onClick={() => setSearch("")}
              className="text-xs font-semibold text-[#5e6450] hover:text-[#30362c]"
            >
              Clear
            </button>
          )}
        </div>
      </section>

      {/* Categories Section */}
      <section
        id="jewellery-categories"
        className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20"
      >
        <div className="mb-9 text-center sm:mb-12">
          <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.3em] text-[#a66b4f] sm:text-xs">
            Details That Define You
          </p>

          <h2 className="font-serif text-3xl text-[#30362c] sm:text-5xl">
            Explore Jewellery
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#77766f]">
            From everyday essentials to statement pieces, find something
            beautiful for every occasion.
          </p>

          <div className="mx-auto mt-5 h-px w-16 bg-[#a66b4f]" />
        </div>

        {loading ? (
          <div className="py-16 text-center">
            <div className="mx-auto h-9 w-9 animate-spin rounded-full border-2 border-[#e4e1da] border-t-[#5e6450]" />
            <p className="mt-4 text-sm text-[#77766f]">
              Loading jewellery categories...
            </p>
          </div>
        ) : filteredCategories.length === 0 ? (
          <div className="rounded-2xl border border-[#e4e1da] bg-white px-5 py-16 text-center">
            <h3 className="font-serif text-2xl text-[#30362c]">
              No Categories Found
            </h3>
            <p className="mt-3 text-sm text-[#77766f]">
              Try searching with a different category name.
            </p>
            {search && (
              <button
                onClick={() => setSearch("")}
                className="mt-5 rounded-full bg-[#30362c] px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-[#5e6450]"
              >
                Clear Search
              </button>
            )}
          </div>
        ) : (
          <>
            <p className="mb-5 text-xs tracking-wide text-[#929087]">
              {filteredCategories.length}{" "}
              {filteredCategories.length === 1 ? "CATEGORY" : "CATEGORIES"}
            </p>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6 lg:grid-cols-4">
              {filteredCategories.map((category) => (
                <Link
                  key={category._id}
                  to={`/jewellery/products/${encodeURIComponent(
                    category.name
                  )}`}
                  className="group overflow-hidden rounded-2xl border border-[#e4e1da] bg-white transition duration-300 hover:-translate-y-1 hover:shadow-lg sm:rounded-3xl"
                >
                  <div className="relative h-[150px] overflow-hidden sm:h-[230px] lg:h-[270px]">
                    <img
                      src={category.image}
                      alt={category.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                    />

                    <div className="absolute inset-0 bg-black/5 transition group-hover:bg-black/15" />
                  </div>

                  <div className="p-3 sm:p-5">
                    <h3 className="truncate font-serif text-base text-[#30362c] sm:text-xl">
                      {category.name}
                    </h3>

                    <div className="mt-3 flex items-center justify-between border-t border-[#e4e1da] pt-3">
                      <span className="text-[9px] font-semibold uppercase tracking-[0.15em] text-[#5e6450] sm:text-[10px]">
                        View Collection
                      </span>

                      <FaArrowRight className="text-xs text-[#a66b4f] transition group-hover:translate-x-1" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </>
        )}
      </section>
    </div>
  );
}
