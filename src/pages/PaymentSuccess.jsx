
import {
  FaCheckCircle,
  FaShoppingBag,
  FaClipboardList,
  FaHome,
  FaBoxOpen,
} from "react-icons/fa";

import { Link, useLocation } from "react-router-dom";
import { useCart } from "../CartContext";

export default function PaymentSuccess() {
  const { clearCheckout } = useCart();

  const location = useLocation();
  const order = location.state?.order;

  const orderId = order?._id || "N/A";

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#faf9f6] px-4 py-10 sm:px-6">
      <div className="w-full max-w-2xl overflow-hidden rounded-3xl border border-[#e4e1da] bg-white shadow-sm">

        {/* Header */}
        <div className="bg-[#30362c] px-6 py-8 text-center sm:px-10">
          <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#c8cbb8]">
            OGY STORE
          </p>

          <h1 className="mt-3 font-serif text-3xl text-[#faf9f6] sm:text-4xl">
            Order Confirmation
          </h1>
        </div>

        <div className="px-6 py-10 text-center sm:px-12 sm:py-12">

          {/* Success Icon */}
          <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-[#e9ebdf] sm:h-28 sm:w-28">
            <FaCheckCircle className="text-5xl text-[#5e6450] sm:text-6xl" />
          </div>

          <p className="mt-7 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#5e6450]">
            Payment Completed
          </p>

          <h2 className="mt-3 font-serif text-3xl text-[#30362c] sm:text-4xl">
            Payment Successful!
          </h2>

          <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-[#77766f]">
            Thank you for shopping with us. Your order has
            been placed successfully. We appreciate your trust
            and hope you love your purchase.
          </p>

          {/* Order Details */}
          <div className="mt-9 rounded-2xl border border-[#e4e1da] bg-[#f8f7f3] p-5 text-left sm:p-7">
            <div className="mb-5 flex items-center gap-3 border-b border-[#e4e1da] pb-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#e9ebdf] text-[#5e6450]">
                <FaBoxOpen />
              </div>

              <div>
                <p className="text-xs font-semibold text-[#30362c]">
                  Order Details
                </p>
                <p className="mt-1 text-[10px] text-[#929087]">
                  Your purchase confirmation
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-2 border-b border-[#e4e1da] pb-4 sm:flex-row sm:items-center sm:justify-between">
              <span className="text-xs text-[#77766f]">
                Order ID
              </span>

              <span className="break-all text-sm font-semibold text-[#30362c] sm:text-right">
                {orderId}
              </span>
            </div>

            <div className="flex items-center justify-between gap-3 pt-4">
              <span className="text-xs text-[#77766f]">
                Amount Paid
              </span>

              <span className="font-serif text-2xl font-semibold text-[#5e6450]">
                ₹{Number(order?.total || 0).toFixed(2)}
              </span>
            </div>
          </div>

          {/* Confirmation Note */}
          <div className="mt-5 rounded-2xl bg-[#e9ebdf] p-4 text-left">
            <div className="flex items-start gap-3">
              <FaCheckCircle className="mt-1 shrink-0 text-[#5e6450]" />

              <p className="text-xs leading-6 text-[#4f5945]">
                Your order has been confirmed. You can visit
                My Orders to check its latest status and details.
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="mt-9 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <Link
              to="/current-orders"
              onClick={clearCheckout}
              className="flex items-center justify-center gap-3 rounded-full bg-[#30362c] px-5 py-4 text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-[#5e6450]"
            >
              <FaClipboardList />
              View My Orders
            </Link>

            <Link
              to="/"
              onClick={clearCheckout}
              className="flex items-center justify-center gap-3 rounded-full border border-[#5e6450] px-5 py-4 text-xs font-semibold uppercase tracking-wider text-[#5e6450] transition hover:bg-[#f1efe9]"
            >
              <FaShoppingBag />
              Continue Shopping
            </Link>
          </div>

          {/* Home Link */}
          <Link
            to="/"
            className="mt-8 inline-flex items-center gap-2 text-xs font-semibold text-[#77766f] transition hover:text-[#a66b4f]"
          >
            <FaHome />
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
