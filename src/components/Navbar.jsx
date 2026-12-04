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
      if (othersRef.current && !othersRef.current.contains(event.target)) {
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
    "relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#e4e1da] bg-white/60 text-[#30362c] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#5e6450] hover:bg-[#5e6450] hover:text-white sm:h-11 sm:w-11";

  const badgeClasses =
    "absolute -right-1.5 -top-1.5 flex h-4 w-4 items-center justify-center rounded-full border-2 border-[#faf9f6] bg-[#a66b4f] text-[9px] font-semibold text-white sm:h-5 sm:w-5 sm:text-[10px]";

  const secondaryIconClasses =
    "flex h-10 w-10 items-center justify-center rounded-full border border-[#e4e1da] bg-white/60 text-[#30362c] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#5e6450] hover:bg-[#5e6450] hover:text-white";

  const mobileAccountLinkClasses =
    "flex items-center gap-3 border-b border-[#e4e1da] py-3.5 text-left text-sm font-medium text-[#30362c] transition hover:text-[#5e6450]";

  return (
    <>
      <nav
        className={
          variant === "home"
            ? "fixed left-0 top-0 z-[1000] w-full border-b border-[#e4e1da]/90 bg-[#faf9f6]/95 px-3 py-3 shadow-[0_4px_24px_rgba(48,54,44,0.04)] backdrop-blur-xl sm:px-6 sm:py-4 lg:px-8"
            : "sticky top-0 z-50 border-b border-[#e4e1da]/90 bg-[#faf9f6]/95 shadow-[0_4px_24px_rgba(48,54,44,0.04)] backdrop-blur-xl"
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
              className={`${secondaryIconClasses} h-9 w-9 shrink-0 lg:hidden`}
            >
              <FaBars size={15} />
            </button>

            {variant !== "home" && (
              <div className="hidden items-center gap-2 lg:flex">
                <button
                  type="button"
                  onClick={() => navigate(-1)}
                  aria-label="Go back"
                  className={secondaryIconClasses}
                >
                  <FaArrowLeft size={14} />
                </button>

                <Link
                  to="/"
                  aria-label="Home"
                  className={secondaryIconClasses}
                >
                  <FaHome size={15} />
                </Link>

                <button
                  type="button"
                  onClick={() => navigate(1)}
                  aria-label="Go forward"
                  className={secondaryIconClasses}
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
            <div className="hidden items-center gap-1.5 lg:flex xl:gap-3">
              {NAV_CATEGORIES.map((item) => (
                <Link
                  key={item}
                  to={`/${item}`}
                  className="rounded-full px-3 py-2 text-[11px] font-semibold tracking-[0.16em] text-[#30362c] uppercase transition-all duration-300 hover:bg-[#f1efe9] hover:text-[#5e6450] xl:px-3.5 xl:text-xs"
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
                  className={`flex items-center gap-2 rounded-full px-3 py-2 text-[11px] font-semibold tracking-[0.16em] text-[#30362c] uppercase transition-all duration-300 hover:bg-[#f1efe9] hover:text-[#5e6450] xl:px-3.5 xl:text-xs ${
                    showOthers ? "bg-[#f1efe9] text-[#5e6450]" : ""
                  }`}
                >
                  Others
                  <FaChevronDown
                    size={10}
                    className={`transition-transform duration-300 ${
                      showOthers ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {showOthers && (
                  <div className="absolute left-1/2 top-full z-[1100] mt-3 w-52 -translate-x-1/2 overflow-hidden rounded-2xl border border-[#e4e1da] bg-[#faf9f6] py-2 shadow-[0_16px_40px_rgba(36,37,33,0.12)]">
                    {OTHER_CATEGORIES.map((item) => (
                      <Link
                        key={item.to}
                        to={item.to}
                        onClick={() => setShowOthers(false)}
                        className="block border-b border-[#e4e1da]/80 px-5 py-3 text-xs font-semibold tracking-[0.1em] text-[#30362c] uppercase last:border-b-0 hover:bg-[#f1efe9] hover:text-[#5e6450]"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-3 lg:gap-3.5">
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
                <span className={badgeClasses}>{wishlistItems.length}</span>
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
                <span className={badgeClasses}>{cartItems.length}</span>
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
            className="fixed inset-0 z-[2500] bg-[#242521]/45 backdrop-blur-[2px] lg:hidden"
            onClick={closeMobileMenu}
          />

          <aside className="fixed left-0 top-0 z-[3000] h-full w-[84%] max-w-[340px] overflow-y-auto border-r border-[#e4e1da] bg-[#faf9f6] p-6 shadow-[12px_0_40px_rgba(36,37,33,0.14)] lg:hidden">
            <div className="mb-8 flex items-center justify-between">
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
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#e4e1da] bg-white/70 text-[#30362c] transition hover:bg-[#f1efe9] hover:text-[#5e6450]"
              >
                <FaTimes size={14} />
              </button>
            </div>

            <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.2em] text-[#a66b4f]">
              Shop by category
            </p>

            <div className="mb-8 flex flex-col">
              {NAV_CATEGORIES.map((item) => (
                <Link
                  key={item}
                  to={`/${item}`}
                  onClick={closeMobileMenu}
                  className="flex items-center justify-between border-b border-[#e4e1da] py-3.5 text-xs font-semibold tracking-[0.12em] text-[#30362c] uppercase transition hover:pl-1 hover:text-[#5e6450]"
                >
                  {item}
                  <FaChevronRight size={11} className="text-[#a6a397]" />
                </Link>
              ))}

              <button
                type="button"
                onClick={() => setShowMobileOthers((open) => !open)}
                aria-expanded={showMobileOthers}
                className="flex items-center justify-between border-b border-[#e4e1da] py-3.5 text-left text-xs font-semibold tracking-[0.12em] text-[#30362c] uppercase transition hover:text-[#5e6450]"
              >
                Others
                <FaChevronDown
                  size={11}
                  className={`text-[#a6a397] transition-transform duration-300 ${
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
                    className="flex items-center justify-between border-b border-[#e4e1da] bg-[#f1efe9]/60 py-3.5 pl-5 text-xs font-medium tracking-[0.1em] text-[#5e6450] uppercase transition hover:text-[#30362c]"
                  >
                    {item.label}
                    <FaChevronRight size={11} className="text-[#a6a397]" />
                  </Link>
                ))}
            </div>

            <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.2em] text-[#a66b4f]">
              Your account
            </p>

            <div className="flex flex-col gap-0.5">
              <button
                type="button"
                onClick={handleProfileClick}
                className={mobileAccountLinkClasses}
              >
                <FaUser size={14} /> My Account
              </button>

              <Link
                to="/wishlist"
                onClick={closeMobileMenu}
                className={mobileAccountLinkClasses}
              >
                <FaHeart size={14} /> Wishlist
                {wishlistItems.length > 0 && (
                  <span className="ml-auto flex h-5 min-w-5 items-center justify-center rounded-full bg-[#a66b4f] px-1.5 text-[10px] font-semibold text-white">
                    {wishlistItems.length}
                  </span>
                )}
              </Link>

              <Link
                to="/cart"
                onClick={closeMobileMenu}
                className={mobileAccountLinkClasses}
              >
                <FaShoppingCart size={14} /> Cart
                {cartItems.length > 0 && (
                  <span className="ml-auto flex h-5 min-w-5 items-center justify-center rounded-full bg-[#a66b4f] px-1.5 text-[10px] font-semibold text-white">
                    {cartItems.length}
                  </span>
                )}
              </Link>

              <Link
                to="/help"
                onClick={closeMobileMenu}
                className={mobileAccountLinkClasses}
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
            className="fixed inset-0 z-[2000] bg-[#242521]/45 backdrop-blur-[2px]"
            onClick={() => setShowSidebar(false)}
          />

          <aside className="fixed right-0 top-0 z-[3000] h-full w-[85%] max-w-[340px] overflow-y-auto border-l border-[#e4e1da] bg-[#faf9f6] p-6 shadow-[-12px_0_40px_rgba(36,37,33,0.14)]">
            <div className="mb-8 flex items-center justify-between border-b border-[#e4e1da] pb-5">
              <div>
                <p className="mb-1 text-[10px] font-bold uppercase tracking-[0.2em] text-[#a66b4f]">
                  Welcome
                </p>
                <h2 className="font-serif text-2xl font-normal text-[#30362c]">
                  My Account
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setShowSidebar(false)}
                aria-label="Close account sidebar"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#e4e1da] text-[#30362c] transition hover:bg-[#f1efe9]"
              >
                <FaTimes size={14} />
              </button>
            </div>

            <div className="flex flex-col gap-0">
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
                  className="border-b border-[#e4e1da] py-4 text-sm font-medium text-[#30362c] transition hover:pl-1 hover:text-[#5e6450]"
                >
                  {item.label}
                </Link>
              ))}

              <button
                type="button"
                onClick={handleLogout}
                className="mt-6 rounded-full bg-[#30362c] py-3 text-xs font-semibold tracking-[0.16em] text-white uppercase transition hover:bg-[#5e6450]"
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
