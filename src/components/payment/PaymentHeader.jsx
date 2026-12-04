
import {
  FaArrowLeft,
  FaLock,
  FaShoppingCart,
  FaCreditCard,
  FaCheckCircle,
} from "react-icons/fa";

import { useNavigate } from "react-router-dom";

export default function PaymentHeader() {
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-50 border-b border-[#e4e1da] bg-[#faf9f6]/95 shadow-sm backdrop-blur-md">
      {/* Top Header */}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 sm:py-5">
        {/* Left */}
        <div className="flex min-w-0 items-center gap-3 sm:gap-5">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#e4e1da] text-[#30362c] transition hover:border-[#5e6450] hover:bg-[#f1efe9] sm:h-12 sm:w-12"
            aria-label="Go back"
          >
            <FaArrowLeft />
          </button>

          <div className="min-w-0">
            <h1 className="font-serif text-2xl text-[#30362c] sm:text-3xl">
              Secure Payment
            </h1>

            <p className="mt-1 text-xs text-[#77766f] sm:text-sm">
              Complete your purchase securely
            </p>
          </div>
        </div>

        {/* Security Badge */}
        <div className="hidden items-center gap-3 rounded-2xl border border-[#dfe2d5] bg-[#f1f2eb] px-4 py-3 sm:flex">
          <FaLock className="text-xl text-[#5e6450]" />

          <div>
            <h4 className="text-sm font-semibold text-[#30362c]">
              256-bit SSL Secure
            </h4>

            <p className="text-xs text-[#77766f]">
              Encrypted Payment Gateway
            </p>
          </div>
        </div>
      </div>

      {/* Checkout Progress */}
      <div className="border-t border-[#e4e1da] bg-white">
        <div className="mx-auto max-w-7xl overflow-x-auto px-4 py-4 sm:px-6">
          <div className="mx-auto flex min-w-[440px] items-center justify-center gap-3 sm:gap-6">
            {/* Cart */}
            <div className="flex items-center gap-2 sm:gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#5e6450] text-white sm:h-11 sm:w-11">
                <FaShoppingCart />
              </div>

              <div>
                <p className="text-[10px] text-[#99968c] sm:text-xs">
                  Step 1
                </p>

                <p className="text-xs font-semibold text-[#5e6450] sm:text-sm">
                  Cart
                </p>
              </div>
            </div>

            <div className="h-[2px] w-8 rounded-full bg-[#5e6450] sm:w-16" />

            {/* Checkout */}
            <div className="flex items-center gap-2 sm:gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#5e6450] text-white sm:h-11 sm:w-11">
                <FaCheckCircle />
              </div>

              <div>
                <p className="text-[10px] text-[#99968c] sm:text-xs">
                  Step 2
                </p>

                <p className="text-xs font-semibold text-[#5e6450] sm:text-sm">
                  Checkout
                </p>
              </div>
            </div>

            <div className="h-[2px] w-8 rounded-full bg-[#a66b4f] sm:w-16" />

            {/* Payment */}
            <div className="flex items-center gap-2 sm:gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#30362c] text-white ring-4 ring-[#e9e9df] sm:h-11 sm:w-11">
                <FaCreditCard />
              </div>

              <div>
                <p className="text-[10px] font-semibold text-[#a66b4f] sm:text-xs">
                  Step 3
                </p>

                <p className="text-xs font-semibold text-[#30362c] sm:text-sm">
                  Payment
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
