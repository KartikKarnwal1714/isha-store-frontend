
import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FaSearch,
  FaShoppingCart,
  FaUser,
  FaHeart,
  FaHome,
  FaArrowLeft,
  FaArrowRight,
  FaBars,
  FaTimes,
  FaChevronRight,
  FaChevronDown,
} from "react-icons/fa";
import ogyLogo from "../assets/ogy-logo.png";
import { useCart } from "../CartContext";
import { useWishlist } from "../WishlistContext";

const NAV_CATEGORIES = ["men", "women", "kids", "brands"];

const OTHER_CATEGORIES = [
  { label: "Cosmetics", to: "/cosmetics" },
  { label: "Jewellery", to: "/jewellery" },
  { label: "New Born", to: "/newborn" },
];

export default function Navbar({ variant = "page" }) {
  const navigate = useNavigate();
  const { cartItems = [] } = useCart();
  const { wishlistItems = [] } = useWishlist();

  const [showSidebar, setShowSidebar] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [showOthers, setShowOthers] = useState(false);
  const [showMobileOthers, setShowMobileOthers] = useState(false);

  const othersRef = useRef(null);

  useEffect(() => {
    if (!showOthers) return undefined;

    const handleOutsideClick = (event) => {
      if (
        othersRef.current &&
        !othersRef.current.contains(event.target)
      ) {
        setShowOthers(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key === "Escape") setShowOthers(false);
    };

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [showOthers]);

  const isLoggedIn = () => {
    return Boolean(
      localStorage.getItem("customerToken") ||
      localStorage.getItem("customer")
    );
  };

  const closeMobileMenu = () => setShowMobileMenu(false);

  const handleProfileClick = () => {
    closeMobileMenu();

    if (isLoggedIn()) {
      setShowSidebar(true);
    } else {
      navigate("/login");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("customer");
    localStorage.removeItem("customerToken");
    setShowSidebar(false);
    closeMobileMenu();
    navigate("/login");
  };

  const iconButtonClasses =
    "relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-orange-200 transition hover:bg-[#7c3aed] hover:text-white sm:h-11 sm:w-11";

  const badgeClasses =
    "absolute -right-1.5 -top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[9px] text-white sm:h-5 sm:w-5 sm:text-[10px]";

  return (
    <>
      <nav
        className={
          variant === "home"
            ? "fixed left-0 top-0 z-[1000] w-full border-b border-orange-200 bg-[#fff7ed]/95 px-3 py-3 shadow-md backdrop-blur-xl sm:px-6 sm:py-5 lg:px-8"
            : "sticky top-0 z-50 border-b border-orange-200 bg-[#fff7ed]/95 shadow-sm backdrop-blur-xl"
        }
      >
        <div
          className={
            variant === "home"
              ? "flex w-full items-center justify-between gap-2"
              : "mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-3 sm:h-20 sm:px-6"
          }
        >
          <div className="flex min-w-0 items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => setShowMobileMenu(true)}
              aria-label="Open menu"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-orange-200 transition hover:bg-[#7c3aed] hover:text-white sm:h-11 sm:w-11 lg:hidden"
            >
              <FaBars size={15} />
            </button>

            {variant !== "home" && (
              <div className="hidden items-center gap-3 lg:flex">
                <button
                  type="button"
                  onClick={() => navigate(-1)}
                  aria-label="Go back"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-orange-200 transition hover:bg-[#7c3aed] hover:text-white"
                >
                  <FaArrowLeft size={14} />
                </button>

                <Link
                  to="/"
                  aria-label="Home"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-orange-200 transition hover:bg-[#7c3aed] hover:text-white"
                >
                  <FaHome size={15} />
                </Link>

                <button
                  type="button"
                  onClick={() => navigate(1)}
                  aria-label="Go forward"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-orange-200 transition hover:bg-[#7c3aed] hover:text-white"
                >
                  <FaArrowRight size={14} />
                </button>
              </div>
            )}
          </div>

          <Link
            to="/"
            aria-label="OGY Store home"
            className="flex min-w-0 flex-1 items-center justify-center px-1 lg:flex-none"
          >
            <img
              src={ogyLogo}
              alt="OGY Store - Original Brands, Your Style"
              className="ogy-navbar-logo"
            />
          </Link>

          {variant === "home" && (
            <div className="hidden items-center gap-3 text-sm font-bold lg:flex xl:gap-5 xl:text-base">
              {NAV_CATEGORIES.map((item) => (
                <Link
                  key={item}
                  to={`/${item}`}
                  className="rounded-full px-3 py-2 uppercase transition-all duration-300 hover:bg-[#7c3aed] hover:text-white xl:px-4"
                >
                  {item}
                </Link>
              ))}

              <div className="relative" ref={othersRef}>
                <button
                  type="button"
                  onClick={() => setShowOthers((open) => !open)}
                  aria-haspopup="true"
                  aria-expanded={showOthers}
                  className={`flex items-center gap-2 rounded-full px-3 py-2 uppercase transition-all duration-300 xl:px-4 ${
                    showOthers
                      ? "bg-[#7c3aed] text-white"
                      : "hover:bg-[#7c3aed] hover:text-white"
                  }`}
                >
                  Others
                  <FaChevronDown
                    size={11}
                    className={`transition-transform duration-300 ${
                      showOthers ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {showOthers && (
                  <div className="absolute left-1/2 top-full z-[1100] mt-3 w-52 -translate-x-1/2 overflow-hidden rounded-xl border border-orange-100 bg-white py-2 shadow-xl">
                    {OTHER_CATEGORIES.map((item) => (
                      <Link
                        key={item.to}
                        to={item.to}
                        onClick={() => setShowOthers(false)}
                        className="block border-b border-orange-100 px-5 py-3 text-sm font-bold uppercase last:border-b-0 hover:bg-[#7c3aed] hover:text-white"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-3 lg:gap-4">
            <button
              type="button"
              onClick={() => navigate("/search")}
              aria-label="Search"
              className={iconButtonClasses}
            >
              <FaSearch size={14} />
            </button>

            <Link
              to="/wishlist"
              aria-label="Wishlist"
              className={`${iconButtonClasses} hidden sm:flex`}
            >
              <FaHeart size={14} />
              {wishlistItems.length > 0 && (
                <span className={badgeClasses}>
                  {wishlistItems.length}
                </span>
              )}
            </Link>

            <button
              type="button"
              onClick={handleProfileClick}
              aria-label="Account"
              className={`${iconButtonClasses} hidden sm:flex`}
            >
              <FaUser size={14} />
            </button>

            <Link
              to="/cart"
              aria-label="Cart"
              className={iconButtonClasses}
            >
              <FaShoppingCart size={14} />
              {cartItems.length > 0 && (
                <span className={badgeClasses}>
                  {cartItems.length}
                </span>
              )}
            </Link>
          </div>
        </div>
      </nav>

      {showMobileMenu && (
        <>
          <button
            type="button"
            aria-label="Close menu overlay"
            className="fixed inset-0 z-[2500] bg-black/50 lg:hidden"
            onClick={closeMobileMenu}
          />

          <aside className="fixed left-0 top-0 z-[3000] h-full w-[80%] max-w-[320px] overflow-y-auto bg-white p-6 shadow-2xl lg:hidden">
            <div className="mb-6 flex items-center justify-between">
              <Link
                to="/"
                onClick={closeMobileMenu}
                aria-label="OGY Store home"
              >
                <img
                  src={ogyLogo}
                  alt="OGY Store"
                  className="h-10 w-auto max-w-[190px] object-contain"
                />
              </Link>

              <button
                type="button"
                onClick={closeMobileMenu}
                aria-label="Close menu"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-orange-200"
              >
                <FaTimes size={14} />
              </button>
            </div>

            <p className="mb-2 text-xs font-bold uppercase tracking-wider text-gray-400">
              Shop by category
            </p>

            <div className="mb-6 flex flex-col">
              {NAV_CATEGORIES.map((item) => (
                <Link
                  key={item}
                  to={`/${item}`}
                  onClick={closeMobileMenu}
                  className="flex items-center justify-between border-b border-orange-100 py-3 text-sm font-bold uppercase transition hover:text-[#7c3aed]"
                >
                  {item}
                  <FaChevronRight size={11} className="text-gray-300" />
                </Link>
              ))}

              <button
                type="button"
                onClick={() =>
                  setShowMobileOthers((open) => !open)
                }
                aria-expanded={showMobileOthers}
                className="flex items-center justify-between border-b border-orange-100 py-3 text-left text-sm font-bold uppercase transition hover:text-[#7c3aed]"
              >
                Others
                <FaChevronDown
                  size={11}
                  className={`text-gray-300 transition-transform duration-300 ${
                    showMobileOthers ? "rotate-180" : ""
                  }`}
                />
              </button>

              {showMobileOthers &&
                OTHER_CATEGORIES.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={closeMobileMenu}
                    className="flex items-center justify-between border-b border-orange-100 py-3 pl-5 text-sm font-semibold uppercase transition hover:text-[#7c3aed]"
                  >
                    {item.label}
                    <FaChevronRight size={11} className="text-gray-300" />
                  </Link>
                ))}
            </div>

            <p className="mb-2 text-xs font-bold uppercase tracking-wider text-gray-400">
              Your account
            </p>

            <div className="flex flex-col gap-1">
              <button
                type="button"
                onClick={handleProfileClick}
                className="flex items-center gap-3 border-b border-orange-100 py-3 text-left text-sm font-semibold"
              >
                <FaUser size={14} /> My Account
              </button>

              <Link
                to="/wishlist"
                onClick={closeMobileMenu}
                className="flex items-center gap-3 border-b border-orange-100 py-3 text-sm font-semibold"
              >
                <FaHeart size={14} /> Wishlist
                {wishlistItems.length > 0 && (
                  <span className="ml-auto flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-[10px] text-white">
                    {wishlistItems.length}
                  </span>
                )}
              </Link>

              <Link
                to="/cart"
                onClick={closeMobileMenu}
                className="flex items-center gap-3 border-b border-orange-100 py-3 text-sm font-semibold"
              >
                <FaShoppingCart size={14} /> Cart
                {cartItems.length > 0 && (
                  <span className="ml-auto flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-[10px] text-white">
                    {cartItems.length}
                  </span>
                )}
              </Link>

              <Link
                to="/help"
                onClick={closeMobileMenu}
                className="flex items-center gap-3 border-b border-orange-100 py-3 text-sm font-semibold"
              >
                Help
              </Link>
            </div>
          </aside>
        </>
      )}

      {showSidebar && (
        <>
          <button
            type="button"
            aria-label="Close account sidebar"
            className="fixed inset-0 z-[2000] bg-black/50"
            onClick={() => setShowSidebar(false)}
          />

          <aside className="fixed right-0 top-0 z-[3000] h-full w-[85%] max-w-[320px] overflow-y-auto bg-white p-6 shadow-2xl">
            <div className="mb-8 flex items-center justify-between">
              <h2 className="text-2xl font-bold text-[#7c3aed]">
                My Account
              </h2>

              <button
                type="button"
                onClick={() => setShowSidebar(false)}
                aria-label="Close account sidebar"
                className="text-2xl"
              >
                <FaTimes />
              </button>
            </div>

            <div className="flex flex-col gap-4">
              {[
                { label: "Profile", to: "/profile" },
                { label: "My Addresses", to: "/addresses" },
                { label: "Wishlist", to: "/wishlist" },
                { label: "My Cart", to: "/cart" },
                { label: "Previous Orders", to: "/previous-orders" },
                { label: "Current Orders", to: "/current-orders" },
                { label: "Help", to: "/help" },
              ].map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setShowSidebar(false)}
                  className="border-b pb-3 text-lg"
                >
                  {item.label}
                </Link>
              ))}

              <button
                type="button"
                onClick={handleLogout}
                className="mt-4 rounded-lg bg-red-500 py-3 text-white"
              >
                Logout
              </button>
            </div>
          </aside>
        </>
      )}
    </>
  );
}
