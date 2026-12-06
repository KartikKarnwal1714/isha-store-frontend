
import {
  FaTimesCircle,
  FaRedo,
  FaShoppingCart,
  FaHome,
  FaHeadset,
  FaShieldAlt,
} from "react-icons/fa";

import { Link } from "react-router-dom";

export default function PaymentFailed() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#faf9f6] px-4 py-10 sm:px-6">
      <div className="w-full max-w-2xl overflow-hidden rounded-3xl border border-[#e4e1da] bg-white shadow-sm">

        {/* Header */}
        <div className="bg-[#30362c] px-6 py-8 text-center sm:px-10">
          <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#c8cbb8]">
            OGY STORE
          </p>

          <h1 className="mt-3 font-serif text-3xl text-[#faf9f6] sm:text-4xl">
            Payment Status
          </h1>
        </div>

        <div className="px-6 py-10 text-center sm:px-12 sm:py-12">

          {/* Failed Icon */}
          <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-[#f6e8e3] sm:h-28 sm:w-28">
            <FaTimesCircle className="text-5xl text-[#a66b4f] sm:text-6xl" />
          </div>

          <p className="mt-7 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#a66b4f]">
            Transaction Unsuccessful
          </p>

          <h2 className="mt-3 font-serif text-3xl text-[#30362c] sm:text-4xl">
            Payment Failed
          </h2>

          <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-[#77766f]">
            Unfortunately, your payment could not be completed.
            Please try again or choose another payment method.
          </p>

          {/* Information Box */}
          <div className="mt-8 rounded-2xl border border-[#e8d8ce] bg-[#fbf5f1] p-5 text-left sm:p-6">
            <div className="flex items-center gap-3">
              <FaShieldAlt className="shrink-0 text-xl text-[#a66b4f]" />

              <p className="text-sm font-semibold text-[#30362c]">
                Your money is safe
              </p>
            </div>

            <p className="mt-3 text-xs leading-6 text-[#77766f]">
              If any amount was deducted, it may be automatically
              refunded according to your bank or payment provider's
              policy. Please check with your bank for the latest
              refund status.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="mt-9 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <Link
              to="/checkout"
              className="flex items-center justify-center gap-3 rounded-full bg-[#30362c] px-5 py-4 text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-[#5e6450]"
            >
              <FaRedo />
              Retry Payment
            </Link>

            <Link
              to="/cart"
              className="flex items-center justify-center gap-3 rounded-full border border-[#5e6450] px-5 py-4 text-xs font-semibold uppercase tracking-wider text-[#5e6450] transition hover:bg-[#f1efe9]"
            >
              <FaShoppingCart />
              Back to Cart
            </Link>
          </div>

          {/* Support */}
          <div className="mt-9 border-t border-[#e4e1da] pt-7">
            <div className="flex items-center justify-center gap-2 text-[#5e6450]">
              <FaHeadset />
              <p className="text-xs font-semibold uppercase tracking-wider">
                Need Assistance?
              </p>
            </div>

            <p className="mt-2 text-xs leading-6 text-[#77766f]">
              Contact our customer support team for help with
              your payment.
            </p>
          </div>

          {/* Home Link */}
          <Link
            to="/"
            className="mt-7 inline-flex items-center gap-2 text-xs font-semibold text-[#77766f] transition hover:text-[#a66b4f]"
          >
            <FaHome />
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
