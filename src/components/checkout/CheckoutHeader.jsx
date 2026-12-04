
import { Link } from "react-router-dom";
import {
  FaChevronRight,
  FaShoppingCart,
  FaCreditCard,
} from "react-icons/fa";

export default function CheckoutHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-[#e4e1da] bg-[#faf9f6]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-3 px-4 py-4 sm:px-8 sm:py-5 lg:px-12">

        {/* Heading */}
        <div>
          <p className="mb-1 text-[9px] font-semibold uppercase tracking-[0.3em] text-[#a66b4f] sm:text-[10px]">
            OGY Store
          </p>

          <h1 className="font-serif text-2xl font-medium tracking-tight text-[#30362c] sm:text-3xl">
            Checkout
          </h1>
        </div>

        {/* Breadcrumb */}
        <nav
          aria-label="Checkout navigation"
          className="flex flex-wrap items-center gap-2 text-[11px] sm:gap-3 sm:text-xs"
        >
          <Link
            to="/cart"
            className="flex items-center gap-2 text-[#77766f] transition-colors duration-200 hover:text-[#30362c]"
          >
            <FaShoppingCart className="text-[10px]" />
            <span className="font-medium">Shopping Cart</span>
          </Link>

          <FaChevronRight className="text-[8px] text-[#b8b5ab]" />

          <span className="flex items-center gap-2 font-semibold text-[#30362c]">
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#30362c] text-[9px] text-white">
              1
            </span>
            Checkout
          </span>

          <FaChevronRight className="text-[8px] text-[#b8b5ab]" />

          <span className="flex items-center gap-2 text-[#aaa79e]">
            <FaCreditCard className="text-[10px]" />
            Payment
          </span>
        </nav>
      </div>
    </header>
  );
}
