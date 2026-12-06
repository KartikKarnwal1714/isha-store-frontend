
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FaSearch, FaArrowRight } from "react-icons/fa";

import Navbar from "../components/Navbar";
import { getFrontendSubcategories } from "../api/subcategoryAPI";

const DEFAULT_IMAGES = {
  Deodorants:
    "https://images.unsplash.com/photo-1608528577891-eb055944f2e7?q=80&w=1200&auto=format&fit=crop",
  Perfumes:
    "https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=1200&auto=format&fit=crop",
  "Face Wash":
    "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=1200&auto=format&fit=crop",
  "Body Wash":
    "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?q=80&w=1200&auto=format&fit=crop",
  "Shaving Creams":
    "https://images.unsplash.com/photo-1621605815971-fbc98d665033?q=80&w=1200&auto=format&fit=crop",
  Blades:
    "https://images.unsplash.com/photo-1532710093739-9470acff8783?q=80&w=1200&auto=format&fit=crop",
  Razors:
    "https://images.unsplash.com/photo-1621605815971-fbc98d665033?q=80&w=1200&auto=format&fit=crop",
  "Face Creams":
    "https://images.unsplash.com/photo-1556228720-195a672e8a03?q=80&w=1200&auto=format&fit=crop",
  "Roll-Ons":
    "https://images.unsplash.com/photo-1595425964071-2c1ec7c3aa7e?q=80&w=1200&auto=format&fit=crop",
  "Hair Combs":
    "https://images.unsplash.com/photo-1522337660859-02fbefca4702?q=80&w=1200&auto=format&fit=crop",
  "Professional Shampoos":
    "https://images.unsplash.com/photo-1522338242992-e1a54906a8da?q=80&w=1200&auto=format&fit=crop",
  "Hair Color":
    "https://images.unsplash.com/photo-1522338242992-e1a54906a8da?q=80&w=1200&auto=format&fit=crop",
  Serums:
    "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=1200&auto=format&fit=crop",
  Masks:
    "https://images.unsplash.com/photo-1596755389378-c31d21fd1273?q=80&w=1200&auto=format&fit=crop",
  Conditioners:
    "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?q=80&w=1200&auto=format&fit=crop",
  Makeup:
    "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=1200&auto=format&fit=crop",
  "Lakme Products":
    "https://images.unsplash.com/photo-1586495777744-4413f21062fa?q=80&w=1200&auto=format&fit=crop",
  "Color Bar Products":
    "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=1200&auto=format&fit=crop",
  Toiletries:
    "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?q=80&w=1200&auto=format&fit=crop",
  "Baby Face Creams":
    "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?q=80&w=1200&auto=format&fit=crop",
  "Baby Shampoos":
    "https://images.unsplash.com/photo-1522338242992-e1a54906a8da?q=80&w=1200&auto=format&fit=crop",
  "Baby Soaps":
    "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?q=80&w=1200&auto=format&fit=crop",
};

export default function Cosmetics() {
  const [search, setSearch] = useState("");
  const [activeTab, setActiveTab] = useState("women");

  const [categories, setCategories] = useState({
    women: [],
    men: [],
    kids: [],
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCosmeticCategories = async () => {
      try {
        const [womenResponse, menResponse, kidsResponse] =
          await Promise.all([
            getFrontendSubcategories("Womens-Cosmetics"),
            getFrontendSubcategories("Mens-Cosmetics"),
            getFrontendSubcategories("Kids-Cosmetics"),
          ]);

        const prepareCategories = (response) => {
          const data = response.data?.subcategories || [];

          return data.map((subcategory) => ({
            ...subcategory,
            image:
              subcategory.image ||
              DEFAULT_IMAGES[subcategory.name] ||
              DEFAULT_IMAGES["Toiletries"],
          }));
        };

        setCategories({
          women: prepareCategories(womenResponse),
          men: prepareCategories(menResponse),
          kids: prepareCategories(kidsResponse),
        });
      } catch (error) {
        console.error(
          "Cosmetics subcategories error:",
          error.response?.data || error.message
        );

        setCategories({
          women: [],
          men: [],
          kids: [],
        });
      } finally {
        setLoading(false);
      }
    };

    fetchCosmeticCategories();
  }, []);

  const selectedCategories =
    activeTab === "women"
      ? categories.women
      : activeTab === "men"
      ? categories.men
      : categories.kids;

  const filteredCategories = selectedCategories.filter((category) =>
    category.name.toLowerCase().includes(search.toLowerCase())
  );

  const pageTitle =
    activeTab === "women"
      ? "Women's Cosmetics"
      : activeTab === "men"
      ? "Men's Cosmetics"
      : "Kids Care";

  const tabs = [
    { id: "women", label: "Women's Cosmetics" },
    { id: "men", label: "Men's Cosmetics" },
    { id: "kids", label: "Kids Care" },
  ];

  return (
    <div className="min-h-screen bg-[#faf9f6]">
      <Navbar variant="page" />

      {/* Hero */}

      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-7 sm:pt-10">
        <div className="relative h-[300px] sm:h-[400px] lg:h-[470px] overflow-hidden rounded-2xl sm:rounded-3xl">
          <img
            src="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=1400&auto=format&fit=crop"
            alt="Cosmetics collection"
            className="absolute inset-0 w-full h-full object-cover"
          />

          <div className="absolute inset-0 bg-[#25291f]/45" />

          <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-5">
            <span className="text-[#e1c5ad] text-[10px] sm:text-xs uppercase tracking-[0.35em] font-semibold mb-5">
              Everyday Beauty & Care
            </span>

            <h1 className="font-serif text-white text-4xl sm:text-6xl lg:text-8xl tracking-wide">
              PERSONAL CARE
            </h1>

            <p className="text-white/80 text-xs sm:text-sm mt-5 max-w-md leading-relaxed">
              Discover your essentials, from everyday skincare to personal care favourites.
            </p>

            <div className="w-14 h-px bg-[#d5b49a] mt-7" />
          </div>
        </div>
      </section>

      {/* Category Navigation */}

      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-12 sm:pt-16">
        <div className="text-center mb-7">
          <p className="text-[#a66b4f] text-[10px] uppercase tracking-[0.25em] font-semibold mb-2">
            Explore the collection
          </p>

          <h2 className="font-serif text-3xl sm:text-4xl text-[#30362c]">
            Find Your Essentials
          </h2>
        </div>

        {/* Search */}

        <div className="max-w-2xl mx-auto relative">
          <FaSearch className="absolute left-5 top-1/2 -translate-y-1/2 text-[#8a887f]" />

          <input
            id="searchInput"
            type="text"
            placeholder="Search categories..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-white border border-[#e4e1da] rounded-full pl-12 pr-5 py-4 text-sm text-[#30362c] placeholder:text-[#aaa79e] outline-none focus:border-[#5e6450] transition"
          />
        </div>

        {/* Tabs */}

        <div className="flex justify-center mt-8">
          <div className="grid grid-cols-3 w-full max-w-2xl border-b border-[#e4e1da]">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id);
                  setSearch("");
                }}
                className={`relative px-2 py-4 text-[10px] sm:text-sm font-semibold transition ${
                  activeTab === tab.id
                    ? "text-[#30362c]"
                    : "text-[#8a887f] hover:text-[#5e6450]"
                }`}
              >
                {tab.label}

                {activeTab === tab.id && (
                  <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#5e6450]" />
                )}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-8">
          <div>
            <p className="text-[#a66b4f] text-[10px] uppercase tracking-[0.22em] font-semibold mb-2">
              OGY Store Collection
            </p>

            <h2 className="font-serif text-3xl sm:text-4xl text-[#30362c]">
              {pageTitle}
            </h2>
          </div>

          {!loading && (
            <p className="text-xs text-[#8a887f]">
              {filteredCategories.length} categories
            </p>
          )}
        </div>

        {loading ? (
          <div className="py-20 text-center">
            <div className="w-9 h-9 border-2 border-[#e4e1da] border-t-[#5e6450] rounded-full animate-spin mx-auto mb-4" />

            <p className="text-sm text-[#77766f]">
              Loading categories...
            </p>
          </div>
        ) : filteredCategories.length === 0 ? (
          <div className="py-20 text-center bg-white border border-[#e4e1da] rounded-2xl">
            <h3 className="font-serif text-2xl text-[#30362c]">
              No Categories Found
            </h3>

            <p className="text-sm text-[#8a887f] mt-2">
              Try searching with a different category name.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-7">
            {filteredCategories.map((category) => (
              <article
                key={category._id}
                className="group bg-white border border-[#e4e1da] rounded-xl sm:rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
              >
                <Link
                  to={`/cosmetics/products/${activeTab}/${encodeURIComponent(
                    category.name
                  )}`}
                  className="block"
                >
                  <div className="relative overflow-hidden aspect-[4/4.5] bg-[#f1efe9]">
                    <img
                      src={category.image}
                      alt={category.name}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/25 to-transparent opacity-70" />
                  </div>

                  <div className="p-3 sm:p-5">
                    <h3 className="font-serif text-base sm:text-xl text-[#30362c] line-clamp-2 min-h-[42px] sm:min-h-[56px]">
                      {category.name}
                    </h3>

                    <div className="flex items-center justify-between mt-3 pt-3 border-t border-[#e4e1da]">
                      <span className="text-[9px] sm:text-xs uppercase tracking-wider font-semibold text-[#5e6450]">
                        View Products
                      </span>

                      <FaArrowRight className="text-xs text-[#a66b4f] transition-transform duration-300 group-hover:translate-x-1" />
                    </div>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
