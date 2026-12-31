import CategoryRecommendations from "./CategoryRecommendations";

import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

import {
  FaSearch,
  FaArrowLeft,
  FaArrowRight,
  FaFilter,
  FaTimes,
} from "react-icons/fa";

import { getProducts } from "../api/productAPI";
import Navbar from "./Navbar";

export default function CategoryProductsPage({ category, heading }) {
  const { subCategory } = useParams();

  const decodedSubCategory = subCategory || "";

  // PRODUCT STATES
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retry, setRetry] = useState(0);

  // FILTER STATES
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [sort, setSort] = useState("newest");
  const [inStock, setInStock] = useState(false);
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [showFilters, setShowFilters] = useState(false);

  // MEN'S INNERWEAR FILTER
  const [innerwearFilter, setInnerwearFilter] = useState("ALL");

  const isMensInnerwear =
    category.toLowerCase() === "men" &&
    decodedSubCategory.toLowerCase() === "ugs (innerwear)";

  const innerwearTypes = ["ALL", "TRUNK", "V-SHAPE", "BRIEF"];

  // PAGINATION STATES
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [totalProducts, setTotalProducts] = useState(0);

  const productsPerPage = 8;

  // SEARCH DEBOUNCE
  useEffect(() => {
    if (search.trim() === debouncedSearch) return;
    const timer = setTimeout(() => {
      setDebouncedSearch(search.trim());
      setCurrentPage(1);
    }, 500);

    return () => clearTimeout(timer);
  }, [search, debouncedSearch]);

  // Cancel older queries so a previous filter cannot replace newer results.
  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    const params = {
      view: "cards", category, subCategory: decodedSubCategory, search: debouncedSearch,
      sort, page: currentPage, limit: productsPerPage,
    };
    if (inStock) params.inStock = true;
    if (minPrice !== "") params.minPrice = minPrice;
    if (maxPrice !== "") params.maxPrice = maxPrice;

    setLoading(true);
    setError("");
    getProducts(params, signal).then(({ data }) => {
      if (signal.aborted) return;
      setProducts(data.products || []);
      setTotalPages(data.pagination?.totalPages || 0);
      setTotalProducts(data.pagination?.totalProducts || 0);
    }).catch(requestError => {
      if (signal.aborted) return;
      setProducts([]);
      setError(requestError.response?.data?.message || "Products could not be loaded");
    }).finally(() => {
      if (!signal.aborted) setLoading(false);
    });

    return () => controller.abort();
  }, [category, decodedSubCategory, debouncedSearch, sort, inStock, minPrice, maxPrice, currentPage, retry]);

  // PRODUCT HELPERS
  const getProductImage = (product) => {
    return (
      product.colors?.[0]?.images?.[0] ||
      product.images?.[0]?.url ||
      product.images?.[0] ||
      product.image ||
      undefined
    );
  };

  const getProductPrice = (product) => {
    return Number(
      product.minimumPrice ||
        product.colors?.[0]?.sizes?.[0]?.price ||
        product.price ||
        0
    );
  };

  const getProductOriginalPrice = (product) => {
    return Number(
      product.minimumOriginalPrice ||
        product.colors?.[0]?.sizes?.[0]?.originalPrice ||
        product.originalPrice ||
        0
    );
  };

  const getProductStock = (product) => {
    return Number(product.totalStock || 0);
  };

  // MEN'S INNERWEAR BUTTON FILTER
  const handleInnerwearFilter = (type) => {
    setInnerwearFilter(type);

    if (type === "ALL") {
      setSearch("");
    } else {
      setSearch(type);
    }

    setCurrentPage(1);
  };

  // RESET FILTERS
  const resetFilters = () => {
    setSearch("");
    setDebouncedSearch("");
    setInnerwearFilter("ALL");
    setSort("newest");
    setInStock(false);
    setMinPrice("");
    setMaxPrice("");
    setCurrentPage(1);
  };

  const hasActiveFilters =
    search.trim() !== "" ||
    sort !== "newest" ||
    inStock ||
    minPrice !== "" ||
    maxPrice !== "";

  // PAGINATION
  const goToPreviousPage = () => {
    if (currentPage > 1) {
      setCurrentPage((previous) => previous - 1);

      window.scrollTo({
        top: 650,
        behavior: "smooth",
      });
    }
  };

  const goToNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage((previous) => previous + 1);

      window.scrollTo({
        top: 650,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="min-h-screen bg-[#faf9f6] text-[#30362c]">
      <Navbar variant="page" />

      {/* HERO SECTION */}
      <section className="mx-auto max-w-[1440px] px-4 pt-5 sm:px-8 sm:pt-8">
        <div className="group relative h-[190px] overflow-hidden rounded-sm sm:h-[340px] lg:h-[440px]">
          <img
            src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1800&auto=format&fit=crop"
            alt={decodedSubCategory}
            className="h-full w-full object-cover object-center transition-transform duration-1000 group-hover:scale-[1.03]"
          />

          <div className="absolute inset-0 bg-[#20251d]/45" />

          <div className="absolute inset-0 flex flex-col items-center justify-center px-5 text-center text-white">
            <p className="mb-3 text-[9px] font-medium uppercase tracking-[4px] sm:text-xs sm:tracking-[6px]">
              OGY STORE — THE COLLECTION
            </p>

            <h1 className="font-serif text-3xl font-normal tracking-wide sm:text-5xl lg:text-7xl">
              {heading} {decodedSubCategory}
            </h1>

            <div className="mt-5 h-px w-12 bg-white/80" />

            <p className="mt-4 text-[9px] uppercase tracking-[3px] sm:text-[11px]">
              Discover your style
            </p>
          </div>
        </div>
      </section>

      {/* BREADCRUMB */}
      <div className="mx-auto max-w-[1440px] px-4 pt-6 sm:px-8 sm:pt-9">
        <p className="text-[10px] uppercase tracking-[2px] text-[#88877f]">
          <Link to="/" className="transition hover:text-[#a66b4f]">
            Home
          </Link>
          <span className="mx-2">/</span>
          <span>{heading}</span>
          <span className="mx-2">/</span>
          <span className="text-[#30362c]">{decodedSubCategory}</span>
        </p>
      </div>

      {/* SEARCH BAR */}
      <section className="mx-auto max-w-[1440px] px-4 pt-6 sm:px-8 sm:pt-8">
        <div className="flex items-center border-b border-[#dcd9d0] py-3 transition-colors focus-within:border-[#5e6450]">
          <FaSearch className="shrink-0 text-sm text-[#77766f]" />

          <input
            id="searchInput"
            type="text"
            placeholder={`Search ${decodedSubCategory}...`}
            value={search}
            onChange={(event) => {
              setSearch(event.target.value);

              if (event.target.value.trim() !== innerwearFilter) {
                setInnerwearFilter("ALL");
              }
            }}
            className="w-full bg-transparent px-4 text-sm text-[#30362c] outline-none placeholder:text-[#99978e]"
          />

          {search && (
            <button
              type="button"
              onClick={() => {
                setSearch("");
                setInnerwearFilter("ALL");
              }}
              className="p-2 text-[#77766f] transition hover:text-[#a66b4f]"
              aria-label="Clear search"
            >
              <FaTimes />
            </button>
          )}
        </div>
      </section>

      {/* MEN'S INNERWEAR FILTER */}
      {isMensInnerwear && (
        <section className="mx-auto max-w-[1440px] px-4 pt-6 sm:px-8">
          <div className="flex flex-wrap items-center gap-2 border-b border-[#e4e1da] pb-5">
            <span className="mr-2 text-[10px] font-semibold uppercase tracking-[2px] text-[#77766f]">
              Shop by type
            </span>

            {innerwearTypes.map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => handleInnerwearFilter(type)}
                className={`border px-4 py-2 text-[10px] font-medium tracking-[1.5px] transition sm:px-5 ${
                  innerwearFilter === type
                    ? "border-[#30362c] bg-[#30362c] text-white"
                    : "border-[#dcd9d0] bg-transparent text-[#55564c] hover:border-[#30362c]"
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </section>
      )}

      {/* FILTER AND SORT SECTION */}
      <section className="mx-auto max-w-[1440px] px-4 pt-6 sm:px-8 sm:pt-8">
        <div className="border-y border-[#e4e1da] py-4">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm font-medium text-[#30362c]">
                {totalProducts}{" "}
                {totalProducts === 1 ? "Product" : "Products"}
              </p>

              <p className="mt-1 text-[10px] uppercase tracking-[1.5px] text-[#88877f]">
                {heading} / {decodedSubCategory}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <select
                value={sort}
                onChange={(event) => {
                  setSort(event.target.value);
                  setCurrentPage(1);
                }}
                className="min-w-0 border border-[#dcd9d0] bg-transparent px-3 py-2.5 text-[11px] text-[#30362c] outline-none transition focus:border-[#5e6450] sm:px-4"
                aria-label="Sort products"
              >
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
                <option value="nameAsc">Name: A to Z</option>
                <option value="nameDesc">Name: Z to A</option>
                <option value="priceLowToHigh">Price: Low to High</option>
                <option value="priceHighToLow">Price: High to Low</option>
              </select>

              <button
                type="button"
                onClick={() => setShowFilters((previous) => !previous)}
                className={`flex items-center gap-2 border px-4 py-2.5 text-[10px] font-medium uppercase tracking-[1.5px] transition ${
                  showFilters
                    ? "border-[#30362c] bg-[#30362c] text-white"
                    : "border-[#dcd9d0] text-[#30362c] hover:border-[#30362c]"
                }`}
              >
                <FaFilter />
                {showFilters ? "Hide Filters" : "Filters"}
              </button>

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="px-2 py-2.5 text-[10px] font-medium uppercase tracking-[1.5px] text-[#a66b4f] transition hover:text-[#30362c]"
                >
                  Reset
                </button>
              )}
            </div>
          </div>

          {/* EXPANDED FILTERS */}
          {showFilters && (
            <div className="mt-6 grid gap-5 border-t border-[#e4e1da] pt-6 sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <label className="mb-2 block text-[10px] font-semibold uppercase tracking-[1.5px] text-[#77766f]">
                  Minimum Price
                </label>

                <input
                  type="number"
                  min="0"
                  placeholder="₹0"
                  value={minPrice}
                  onChange={(event) => {
                    setMinPrice(event.target.value);
                    setCurrentPage(1);
                  }}
                  className="w-full border border-[#dcd9d0] bg-transparent px-4 py-3 text-sm outline-none transition focus:border-[#5e6450]"
                />
              </div>

              <div>
                <label className="mb-2 block text-[10px] font-semibold uppercase tracking-[1.5px] text-[#77766f]">
                  Maximum Price
                </label>

                <input
                  type="number"
                  min="0"
                  placeholder="₹5000"
                  value={maxPrice}
                  onChange={(event) => {
                    setMaxPrice(event.target.value);
                    setCurrentPage(1);
                  }}
                  className="w-full border border-[#dcd9d0] bg-transparent px-4 py-3 text-sm outline-none transition focus:border-[#5e6450]"
                />
              </div>

              <div>
                <label className="mb-2 block text-[10px] font-semibold uppercase tracking-[1.5px] text-[#77766f]">
                  Availability
                </label>

                <label className="flex cursor-pointer items-center gap-3 border border-[#dcd9d0] px-4 py-3 text-sm">
                  <input
                    type="checkbox"
                    checked={inStock}
                    onChange={(event) => {
                      setInStock(event.target.checked);
                      setCurrentPage(1);
                    }}
                    className="h-4 w-4 accent-[#5e6450]"
                  />
                  <span>In-stock products only</span>
                </label>
              </div>

              <div>
                <label className="mb-2 block text-[10px] font-semibold uppercase tracking-[1.5px] text-[#77766f]">
                  Category
                </label>

                <div className="border border-[#dcd9d0] bg-[#f1efe9] px-4 py-3 text-sm">
                  {heading} / {decodedSubCategory}
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* PRODUCT SECTION */}
      <section className="mx-auto max-w-[1440px] px-4 py-10 sm:px-8 sm:py-14">
        <div className="mb-8 flex flex-col items-center text-center sm:mb-10">
          <p className="mb-3 text-[9px] font-medium uppercase tracking-[3px] text-[#a66b4f]">
            THE OGY EDIT
          </p>

          <h2 className="font-serif text-3xl font-normal text-[#30362c] sm:text-4xl lg:text-5xl">
            {heading} {decodedSubCategory}
          </h2>

          <div className="mt-5 h-px w-12 bg-[#a66b4f]" />
        </div>

        {/* ERROR */}
        {error && (
          <div className="mx-auto mb-8 max-w-xl border border-red-200 bg-red-50 p-5 text-center text-red-700">
            <p className="text-sm font-medium">{error}</p>

            <button
              type="button"
              onClick={() => setRetry(value => value + 1)}
              className="mt-4 bg-[#30362c] px-6 py-3 text-[10px] font-medium uppercase tracking-[1.5px] text-white transition hover:bg-[#5e6450]"
            >
              Try Again
            </button>
          </div>
        )}

        {/* LOADING */}
        {loading ? (
          <div className="py-20 text-center">
            <div className="mx-auto h-10 w-10 animate-spin rounded-full border-2 border-[#e4e1da] border-t-[#5e6450]" />

            <p className="mt-5 text-xs uppercase tracking-[2px] text-[#77766f]">
              Loading collection...
            </p>
          </div>
        ) : products.length === 0 ? (
          /* NO PRODUCTS */
          <div className="py-20 text-center">
            <FaSearch className="mx-auto text-3xl text-[#c5c1b7]" />

            <h2 className="mt-5 font-serif text-3xl text-[#30362c]">
              No Products Found
            </h2>

            <p className="mt-3 text-sm text-[#77766f]">
              Change your search or filter settings.
            </p>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="mt-7 bg-[#30362c] px-7 py-3 text-[10px] font-medium uppercase tracking-[1.5px] text-white transition hover:bg-[#5e6450]"
              >
                Reset Filters
              </button>
            )}
          </div>
        ) : (
          <>
            {/* PRODUCT GRID */}
            <div className="grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-6 sm:gap-y-12 lg:grid-cols-4 lg:gap-x-7">
              {products.map((product) => {
                const price = getProductPrice(product);
                const originalPrice = getProductOriginalPrice(product);
                const stock = getProductStock(product);

                const discount =
                  originalPrice > price && originalPrice > 0
                    ? Math.round(
                        ((originalPrice - price) / originalPrice) * 100
                      )
                    : 0;

                return (
                  <article
                    key={product._id}
                    className="group min-w-0"
                  >
                    {/* PRODUCT IMAGE */}
                    <div className="relative overflow-hidden bg-[#f1efe9]">
                      <Link to={`/product/${product._id}`}>
                        <img
                          src={getProductImage(product)}
                          loading="lazy" decoding="async"
                          alt={product.name || "Product"}
                          className="aspect-[3/4] w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                          onError={(event) => {
                            event.currentTarget.hidden = true;
                          }}
                        />
                      </Link>

                      {discount > 0 && (
                        <span className="absolute left-2 top-2 bg-[#a66b4f] px-2 py-1 text-[9px] font-medium uppercase tracking-wide text-white sm:left-3 sm:top-3 sm:px-3">
                          {discount}% OFF
                        </span>
                      )}

                      {stock <= 0 && (
                        <div className="absolute inset-0 flex items-center justify-center bg-[#30362c]/45">
                          <span className="bg-[#faf9f6] px-4 py-2 text-[10px] font-semibold uppercase tracking-[1.5px] text-[#a66b4f]">
                            Out of Stock
                          </span>
                        </div>
                      )}
                    </div>

                    {/* PRODUCT INFORMATION */}
                    <div className="pt-3 text-left sm:pt-4">
                      <Link to={`/product/${product._id}`}>
                        <h3 className="line-clamp-2 text-xs font-medium leading-relaxed text-[#30362c] transition-colors hover:text-[#a66b4f] sm:text-sm">
                          {product.name}
                        </h3>
                      </Link>

                      <p className="mt-1 text-[10px] uppercase tracking-[1px] text-[#88877f]">
                        {product.brand}
                      </p>

                      <div className="mt-2 flex flex-wrap items-center gap-2">
                        <span className="text-sm font-semibold text-[#30362c] sm:text-base">
                          ₹{price}
                        </span>

                        {originalPrice > price && (
                          <span className="text-[10px] text-[#99978e] line-through sm:text-xs">
                            ₹{originalPrice}
                          </span>
                        )}
                      </div>

                      {stock > 2 && (
                        <p className="mt-2 text-[9px] uppercase tracking-[1px] text-[#5e6450]">
                          In Stock
                        </p>
                      )}

                      {stock > 0 && stock <= 2 && (
                        <p className="mt-2 text-[9px] font-medium uppercase tracking-[1px] text-[#a66b4f]">
                          Only {stock} left
                        </p>
                      )}

                      {stock <= 0 && (
                        <p className="mt-2 text-[9px] font-medium uppercase tracking-[1px] text-red-600">
                          Out of Stock
                        </p>
                      )}

                      <Link
                        to={`/product/${product._id}`}
                        className="mt-3 block w-full border border-[#30362c] py-2.5 text-center text-[9px] font-medium uppercase tracking-[1.5px] text-[#30362c] transition duration-300 hover:bg-[#30362c] hover:text-white sm:mt-4 sm:py-3"
                      >
                        View Product
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* PAGINATION */}
            {totalPages > 1 && (
              <div className="mt-14 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6">
                <button
                  type="button"
                  onClick={goToPreviousPage}
                  disabled={currentPage === 1}
                  className="flex items-center gap-2 border border-[#dcd9d0] px-5 py-3 text-[10px] font-medium uppercase tracking-[1.5px] transition hover:border-[#30362c] hover:bg-[#30362c] hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <FaArrowLeft />
                  Previous
                </button>

                <div className="px-4 py-3 text-[10px] font-medium uppercase tracking-[1.5px] text-[#77766f]">
                  Page {currentPage} of {totalPages}
                </div>

                <button
                  type="button"
                  onClick={goToNextPage}
                  disabled={currentPage === totalPages}
                  className="flex items-center gap-2 border border-[#dcd9d0] px-5 py-3 text-[10px] font-medium uppercase tracking-[1.5px] transition hover:border-[#30362c] hover:bg-[#30362c] hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Next
                  <FaArrowRight />
                </button>
              </div>
            )}
          </>
        )}
      </section>
      {!loading && !error && products.length > 0 && (
        <CategoryRecommendations
          key={JSON.stringify([category, decodedSubCategory])}
          category={category}
          subCategory={decodedSubCategory}
        />
      )}
    </div>
  );
}
