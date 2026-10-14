import { useEffect, useState } from "react";

import { Link } from "react-router-dom";

import { FaSearch } from "react-icons/fa";

import Navbar from "../components/Navbar";
import { getFrontendSubcategories } from "../api/subcategoryAPI";

// Sub categories for "New Born" are created from the admin panel
// (Subcategories page). They show up here automatically.
export default function NewBorn() {
  const [search, setSearch] = useState("");
  const [newBornCategories, setNewBornCategories] =
    useState([]);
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
    <div className="bg-[#fff7ed] min-h-screen">
      <Navbar variant="page" />

      <div className="max-w-7xl mx-auto px-6 pt-10">
        <div className="relative rounded-[40px] overflow-hidden h-[300px] sm:h-[500px] shadow-xl bg-gradient-to-br from-[#7c3aed] via-[#a78bfa] to-[#fbcfe8] flex items-center justify-center">
          <h1 className="text-white text-4xl sm:text-6xl md:text-8xl font-black tracking-[6px] sm:tracking-[12px] text-center px-4">
            NEW BORN
          </h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 mt-10">
        <div className="bg-white rounded-full border-orange-200 flex items-center px-6 py-4 shadow border border-[#7c3aed]/30">
          <FaSearch className="text-[#7c3aed]" />

          <input
            id="newBornSearch"
            type="text"
            placeholder="Search new born categories..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full outline-none px-4 bg-transparent"
          />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-14">
        <h1 className="text-2xl sm:text-4xl font-black text-center mb-6 sm:mb-10">
          New Born Categories
        </h1>

        {loading ? (
          <div className="text-center py-10">
            <p className="text-lg font-semibold">
              Loading categories...
            </p>
          </div>
        ) : filteredCategories.length === 0 ? (
          <div className="text-center py-10">
            <h2 className="text-3xl font-bold">
              {newBornCategories.length === 0
                ? "Categories coming soon"
                : "No Categories Found"}
            </h2>
          </div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-8">
            {filteredCategories.map((category) => (
              <div
                key={category._id}
                className="bg-white rounded-2xl sm:rounded-[35px] border border-orange-100 overflow-hidden shadow-sm hover:shadow-xl transition group"
              >
                {category.image ? (
                  <img
                    src={category.image}
                    alt={category.name}
                    className="h-[130px] sm:h-[280px] w-full object-cover group-hover:scale-105 transition duration-500"
                  />
                ) : (
                  <div className="h-[130px] sm:h-[280px] w-full bg-gradient-to-br from-[#ede9fe] to-[#fce7f3] flex items-center justify-center text-4xl sm:text-7xl font-black text-[#7c3aed]/60">
                    {category.name?.charAt(0)}
                  </div>
                )}

                <div className="p-2.5 sm:p-6 text-center">
                  <h2 className="text-xs sm:text-2xl font-bold mb-2 sm:mb-5 line-clamp-2">
                    {category.name}
                  </h2>

                  <Link
                    to={`/newborn/products/${encodeURIComponent(
                      category.name
                    )}`}
                    className="block w-full bg-[#7c3aed] text-white py-3 rounded-2xl hover:bg-[#7c3aed] transition"
                  >
                    View Products
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
