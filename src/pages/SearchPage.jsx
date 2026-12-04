
import { useEffect, useState } from "react";
import { FaSearch, FaFire, FaTimes } from "react-icons/fa";
import { Link } from "react-router-dom";

import {
  getProducts,
  trackProductSearch,
} from "../api/productAPI";

import Navbar from "../components/Navbar";

export default function SearchProduct() {
  const [search, setSearch] = useState(
    () => new URLSearchParams(window.location.search).get("search") || ""
  );
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);

  const mostSearched = [
    "T-Shirt",
    "Lower",
    "Perfume",
    "Makeup",
    "Jeans",
    "Cosmetics",
  ];

  const fetchProducts = async () => {
    const cleanSearch = search.trim();

    if (!cleanSearch) {
      setProducts([]);
      setLoading(false);
      return;
    }

    try {
      setLoading(true);

      const res = await getProducts({
        search: cleanSearch,
      });

      const foundProducts = res.data.products || [];
      setProducts(foundProducts);

      const customerToken = localStorage.getItem("customerToken");

      if (customerToken && cleanSearch.length >= 2) {
        trackProductSearch(cleanSearch).catch((searchError) => {
          console.error(
            "Search tracking error:",
            searchError.response?.data || searchError.message
          );
        });
      }
    } catch (error) {
      console.error(
        "Search Product Error:",
        error.response?.data || error.message
      );

      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const delaySearch = setTimeout(() => {
      fetchProducts();
    }, 500);

    return () => clearTimeout(delaySearch);
  }, [search]);

  const getProductImage = (product) => {
    return (
      product.colors?.[0]?.images?.[0] ||
      product.images?.[0]?.url ||
      product.images?.[0] ||
      "https://via.placeholder.com/500x500?text=No+Image"
    );
  };

  const getProductPrice = (product) => {
    return (
      product.colors?.[0]?.sizes?.[0]?.price ||
      product.price ||
      product.originalPrice ||
      0
    );
  };

  return (
    <div className="min-h-screen bg-[#faf9f6]">
      <Navbar variant="page" />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">

        {/* Page Heading */}
        <section className="mb-9">
          <p className="text-xs uppercase tracking-[0.25em] text-[#8a897f] mb-3">
            Find Your Style
          </p>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-normal font-serif text-[#30362c]">
            Search Products
          </h1>

          <p className="text-sm sm:text-base text-[#77766f] mt-4">
            Discover products, brands and collections made for you.
          </p>
        </section>

        {/* Search Box */}
        <section className="bg-white border border-[#e4e1da] rounded-2xl p-2 sm:p-3 shadow-sm">
          <div className="flex items-center gap-3 px-3 sm:px-5">
            <FaSearch className="text-[#5e6450] text-lg shrink-0" />

            <input
              type="text"
              placeholder="Search anything..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              className="w-full min-w-0 py-4 outline-none text-sm sm:text-base text-[#30362c] placeholder:text-[#aaa99f] bg-transparent"
            />

            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#77766f] hover:text-[#a66b4f] transition shrink-0"
              >
                <FaTimes />
                <span className="hidden sm:inline">Clear</span>
              </button>
            )}
          </div>
        </section>

        {/* Most Searched */}
        <section className="mt-10 sm:mt-12">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-9 h-9 rounded-full bg-[#e9ece4] flex items-center justify-center">
              <FaFire className="text-[#a66b4f]" />
            </div>

            <div>
              <h2 className="text-xl sm:text-2xl font-serif text-[#30362c]">
                Most Searched
              </h2>
              <p className="text-xs text-[#8a897f] mt-1">
                Explore popular categories
              </p>
            </div>
          </div>

          <div className="flex gap-2.5 sm:gap-3 flex-wrap">
            {mostSearched.map((item) => (
              <button
                type="button"
                key={item}
                onClick={() => setSearch(item)}
                className={`px-4 sm:px-5 py-2.5 rounded-full border text-xs sm:text-sm font-medium transition duration-300 ${
                  search.toLowerCase() === item.toLowerCase()
                    ? "bg-[#30362c] border-[#30362c] text-white"
                    : "bg-white border-[#e4e1da] text-[#5e6450] hover:bg-[#f1efe9] hover:border-[#b9bdad]"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </section>

        {/* Initial Message */}
        {!search.trim() && (
          <div className="text-center mt-20 sm:mt-24 pb-16">
            <div className="w-20 h-20 rounded-full bg-[#f1efe9] flex items-center justify-center mx-auto">
              <FaSearch className="text-3xl text-[#8a897f]" />
            </div>

            <h2 className="text-2xl sm:text-3xl font-serif text-[#30362c] mt-6">
              Find Something You Love
            </h2>

            <p className="text-sm text-[#77766f] mt-3 max-w-md mx-auto leading-6">
              Search by product name, brand, category or subcategory to
              discover your next favourite.
            </p>
          </div>
        )}

        {/* Loading */}
        {loading && (
          <div className="text-center mt-20 pb-16">
            <div className="w-10 h-10 mx-auto border-[3px] border-[#e4e1da] border-t-[#5e6450] rounded-full animate-spin" />

            <p className="text-sm font-medium text-[#5e6450] mt-5">
              Finding your products...
            </p>
          </div>
        )}

        {/* Search Results */}
        {!loading && search.trim() && products.length > 0 && (
          <section className="mt-12 pb-16">
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 border-b border-[#e4e1da] pb-5">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-[#8a897f] mb-2">
                  Your Search
                </p>

                <h2 className="text-2xl sm:text-3xl font-serif text-[#30362c]">
                  Search Results
                </h2>

                <p className="text-sm text-[#77766f] mt-2">
                  Results for "{search.trim()}"
                </p>
              </div>

              <p className="text-xs sm:text-sm text-[#77766f]">
                <span className="font-semibold text-[#30362c]">
                  {products.length}
                </span>{" "}
                {products.length === 1 ? "product" : "products"} found
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-6 mt-7">
              {products.map((item) => (
                <div
                  key={item._id}
                  className="group bg-white border border-[#e4e1da] rounded-xl sm:rounded-2xl overflow-hidden hover:shadow-lg hover:-translate-y-1 transition duration-300"
                >
                  <Link to={`/product/${item._id}`} className="block">
                    <div className="relative bg-[#f1efe9] overflow-hidden">
                      <img
                        src={getProductImage(item)}
                        alt={item.name || "Product"}
                        className="w-full h-[150px] sm:h-[230px] lg:h-[270px] object-cover group-hover:scale-105 transition duration-500"
                        onError={(event) => {
                          event.currentTarget.src =
                            "https://via.placeholder.com/500x500?text=No+Image";
                        }}
                      />
                    </div>
                  </Link>

                  <div className="p-3 sm:p-5">
                    <p className="text-[10px] sm:text-xs uppercase tracking-wider text-[#8a897f] truncate">
                      {item.brand || "No Brand"}
                    </p>

                    <h3 className="text-sm sm:text-base font-semibold text-[#30362c] mt-2 line-clamp-1">
                      {item.name}
                    </h3>

                    <p className="text-[10px] sm:text-xs text-[#8a897f] mt-1.5 line-clamp-1">
                      {item.category || "Uncategorized"}
                      {item.subCategory ? ` / ${item.subCategory}` : ""}
                    </p>

                    <p className="text-base sm:text-lg font-semibold text-[#30362c] mt-3">
                      ₹{getProductPrice(item)}
                    </p>

                    <Link
                      to={`/product/${item._id}`}
                      className="block text-center mt-4 w-full bg-[#30362c] text-white text-[11px] sm:text-xs uppercase tracking-wider font-semibold py-3 rounded-full hover:bg-[#5e6450] transition"
                    >
                      View Product
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* No Results */}
        {!loading && search.trim() && products.length === 0 && (
          <div className="text-center mt-20 pb-16">
            <div className="w-20 h-20 rounded-full bg-[#f1efe9] flex items-center justify-center mx-auto">
              <FaSearch className="text-3xl text-[#8a897f]" />
            </div>

            <h2 className="text-2xl sm:text-3xl font-serif text-[#30362c] mt-6">
              No Products Found
            </h2>

            <p className="text-sm text-[#77766f] mt-3 max-w-md mx-auto leading-6">
              No products matched "{search.trim()}". Try another keyword
              or explore our popular searches.
            </p>

            <button
              type="button"
              onClick={() => setSearch("")}
              className="mt-7 bg-[#30362c] text-white px-7 py-3 rounded-full text-xs uppercase tracking-wider font-semibold hover:bg-[#5e6450] transition"
            >
              Clear Search
            </button>
          </div>
        )}
      </main>
    </div>
  );
}
