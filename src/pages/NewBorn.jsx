
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
  FaSearch,
  FaArrowRight,
  FaBaby,
  FaHeart,
} from "react-icons/fa";

import Navbar from "../components/Navbar";
import { getFrontendSubcategories } from "../api/subcategoryAPI";

export default function NewBorn() {
  const [search, setSearch] = useState("");
  const [newBornCategories, setNewBornCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNewBornCategories = async () => {
      try {
        const response =
          await getFrontendSubcategories("New Born");

        setNewBornCategories(
          response.data?.subcategories || []
        );
      } catch (error) {
        console.error(
          "New Born subcategories error:",
          error.response?.data || error.message
        );

        setNewBornCategories([]);
      } finally {
        setLoading(false);
      }
    };

    fetchNewBornCategories();
  }, []);

  const filteredCategories = newBornCategories.filter(
    (category) =>
      category.name
        .toLowerCase()
        .includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#faf9f6]">
      <Navbar variant="page" />

      {/* Hero Section */}
      <section className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 sm:pt-12">
        <div className="relative flex min-h-[320px] items-center overflow-hidden rounded-3xl bg-[#30362c] sm:min-h-[460px]">
          <div className="absolute -right-16 -top-20 h-72 w-72 rounded-full border border-white/10 sm:h-96 sm:w-96" />
          <div className="absolute -right-5 top-5 h-52 w-52 rounded-full border border-white/10 sm:h-72 sm:w-72" />

          <div className="relative z-10 max-w-2xl px-7 py-12 sm:px-14 sm:py-16">
            <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.3em] text-[#c8cbb8] sm:text-xs">
              Little Ones, Endless Love
            </p>

            <h1 className="font-serif text-5xl leading-tight text-[#faf9f6] sm:text-7xl lg:text-8xl">
              New Born
            </h1>

            <p className="mt-5 max-w-md text-sm leading-7 text-[#deded4] sm:text-base">
              Thoughtfully chosen essentials for your
              little one's first moments. Explore our
              collection made with comfort and care.
            </p>

            <div className="mt-8 flex items-center gap-3 text-xs font-medium uppercase tracking-[0.15em] text-[#d6d7c9]">
              <FaHeart className="text-[#c99b82]" />
              Made for little moments
            </div>
          </div>

          <div className="absolute bottom-8 right-8 hidden h-32 w-32 items-center justify-center rounded-full border border-white/20 text-5xl text-white/30 sm:flex lg:bottom-14 lg:right-16 lg:h-44 lg:w-44 lg:text-7xl">
            <FaBaby />
          </div>
        </div>
      </section>

      {/* Search */}
      <section className="mx-auto max-w-7xl px-4 pt-10 sm:px-6">
        <div className="mx-auto flex max-w-2xl items-center rounded-full border border-[#e4e1da] bg-white px-5 py-4 shadow-sm transition focus-within:border-[#5e6450]">
          <FaSearch className="shrink-0 text-[#5e6450]" />

          <input
            id="newBornSearch"
            type="text"
            placeholder="Search newborn categories..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-transparent px-4 text-sm text-[#30362c] outline-none placeholder:text-[#aaa79e]"
          />

          {search && (
            <button
              type="button"
              onClick={() => setSearch("")}
              className="text-xs font-semibold text-[#a66b4f] hover:text-[#30362c]"
            >
              Clear
            </button>
          )}
        </div>
      </section>

      {/* Categories */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16">
        <div className="mb-8 text-center sm:mb-12">
          <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#a66b4f]">
            Carefully Curated
          </p>

          <h2 className="font-serif text-3xl text-[#30362c] sm:text-4xl">
            New Born Categories
          </h2>

          <p className="mx-auto mt-3 max-w-lg text-sm leading-7 text-[#77766f]">
            Discover lovely essentials and everyday
            comforts for your newest family member.
          </p>
        </div>

        {loading ? (
          <div className="py-16 text-center">
            <div className="mx-auto h-10 w-10 animate-spin rounded-full border-2 border-[#e4e1da] border-t-[#5e6450]" />

            <p className="mt-5 text-sm text-[#77766f]">
              Loading categories...
            </p>
          </div>
        ) : filteredCategories.length === 0 ? (
          <div className="rounded-3xl border border-[#e4e1da] bg-white px-5 py-16 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#f1efe9] text-2xl text-[#5e6450]">
              <FaBaby />
            </div>

            <h3 className="mt-5 font-serif text-2xl text-[#30362c]">
              {newBornCategories.length === 0
                ? "Categories Coming Soon"
                : "No Categories Found"}
            </h3>

            <p className="mt-3 text-sm text-[#77766f]">
              {newBornCategories.length === 0
                ? "Our newborn collection will be available here soon."
                : "Try searching with a different category name."}
            </p>

            {search && (
              <button
                onClick={() => setSearch("")}
                className="mt-5 text-xs font-semibold uppercase tracking-wider text-[#a66b4f] hover:text-[#30362c]"
              >
                Clear Search
              </button>
            )}
          </div>
        ) : (
          <>
            <div className="mb-5 flex items-center justify-between">
              <p className="text-xs text-[#77766f]">
                {filteredCategories.length}{" "}
                {filteredCategories.length === 1
                  ? "Category"
                  : "Categories"}
              </p>

              <span className="text-[10px] font-semibold uppercase tracking-[0.15em] text-[#929087]">
                Explore Collection
              </span>
            </div>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4">
              {filteredCategories.map((category) => (
                <article
                  key={category._id}
                  className="group overflow-hidden rounded-2xl border border-[#e4e1da] bg-white transition duration-300 hover:-translate-y-1 hover:shadow-lg sm:rounded-3xl"
                >
                  <Link
                    to={`/newborn/products/${encodeURIComponent(
                      category.name
                    )}`}
                    className="block"
                  >
                    <div className="relative h-36 overflow-hidden bg-[#f1efe9] sm:h-60 lg:h-64">
                      {category.image ? (
                        <img
                          src={category.image}
                          alt={category.name}
                          loading="lazy"
                          className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center bg-[#eeede5] font-serif text-6xl text-[#5e6450]/40 sm:text-8xl">
                          {category.name?.charAt(0)}
                        </div>
                      )}

                      <div className="absolute inset-0 bg-gradient-to-t from-[#30362c]/35 to-transparent opacity-60" />
                    </div>

                    <div className="p-3 sm:p-5">
                      <h3 className="line-clamp-2 min-h-10 font-serif text-sm text-[#30362c] sm:min-h-0 sm:text-xl">
                        {category.name}
                      </h3>

                      <div className="mt-3 flex items-center justify-between border-t border-[#e4e1da] pt-3">
                        <span className="text-[9px] font-semibold uppercase tracking-[0.12em] text-[#5e6450] sm:text-[10px]">
                          Explore Category
                        </span>

                        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#f1efe9] text-xs text-[#5e6450] transition group-hover:bg-[#30362c] group-hover:text-white sm:h-9 sm:w-9">
                          <FaArrowRight />
                        </span>
                      </div>
                    </div>
                  </Link>
                </article>
              ))}
            </div>
          </>
        )}
      </section>
    </div>
  );
}
