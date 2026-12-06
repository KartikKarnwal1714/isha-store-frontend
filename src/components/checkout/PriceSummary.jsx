
import {
  FaTag,
  FaGift,
  FaShieldAlt,
  FaArrowRight,
} from "react-icons/fa";

import { useNavigate } from "react-router-dom";
import { useCart } from "../../CartContext";

export default function PriceSummary() {
  const navigate = useNavigate();

  const {
    subtotal,
    shipping,
    tax,
    discount,
    grandTotal,
    totalItems,
    selectedAddress,
    cartItems,
  } = useCart();

  const platformFee = 20;
  const finalTotal = grandTotal + platformFee;

  const formatPrice = (value) =>
    Number(value || 0).toFixed(2);

  const canProceed =
    cartItems.length > 0 && Boolean(selectedAddress);

  return (
    <div className="sticky top-24">
      <div className="overflow-hidden rounded-3xl border border-[#e4e1da] bg-[#fffefa] shadow-sm">

        {/* Header */}
        <div className="bg-[#30362c] px-6 py-7 text-white">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#c6c9b9]">
            OGY Store
          </p>

          <h2 className="mt-2 font-serif text-3xl">
            Order Summary
          </h2>

          <p className="mt-2 text-sm text-[#d5d7cc]">
            {totalItems} item(s) in your shopping bag
          </p>
        </div>

        <div className="p-5 sm:p-6">

          {/* Coupon */}
          <div className="flex items-center justify-between gap-3 rounded-2xl border border-[#e4e1da] bg-[#f7f6f1] p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#e8e9df] text-[#5e6450]">
                <FaTag />
              </div>

              <div>
                <h4 className="font-semibold text-[#30362c]">
                  Apply Coupon
                </h4>

                <p className="mt-1 text-xs text-[#77766f]">
                  Save more on your order
                </p>
              </div>
            </div>

            <span className="text-xs font-semibold uppercase tracking-wider text-[#5e6450]">
              Available
            </span>
          </div>

          {/* Gift Wrap */}
          <div className="mt-3 flex items-center justify-between gap-3 rounded-2xl border border-[#e4e1da] p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#f1e9e2] text-[#a66b4f]">
                <FaGift />
              </div>

              <div>
                <h4 className="font-semibold text-[#30362c]">
                  Gift Wrap
                </h4>

                <p className="mt-1 text-xs text-[#77766f]">
                  Gift wrapping option · ₹49
                </p>
              </div>
            </div>

            <span className="text-xs text-[#77766f]">
              Optional
            </span>
          </div>

          {/* Price Details */}
          <div className="mt-8">
            <h3 className="font-serif text-2xl text-[#30362c]">
              Price Details
            </h3>

            <div className="mt-5 space-y-4 text-sm">
              <div className="flex justify-between gap-3">
                <span className="text-[#77766f]">
                  Subtotal
                </span>

                <span className="font-medium text-[#30362c]">
                  ₹{formatPrice(subtotal)}
                </span>
              </div>

              <div className="flex justify-between gap-3">
                <span className="text-[#77766f]">
                  Shipping
                </span>

                <span className="font-medium text-[#5e6450]">
                  {shipping === 0
                    ? "FREE"
                    : `₹${formatPrice(shipping)}`}
                </span>
              </div>

              <div className="flex justify-between gap-3">
                <span className="text-[#77766f]">
                  Platform Fee
                </span>

                <span className="font-medium text-[#30362c]">
                  ₹{formatPrice(platformFee)}
                </span>
              </div>

              <div className="flex justify-between gap-3">
                <span className="text-[#77766f]">
                  GST (18%)
                </span>

                <span className="font-medium text-[#30362c]">
                  ₹{formatPrice(tax)}
                </span>
              </div>

              <div className="flex justify-between gap-3">
                <span className="text-[#77766f]">
                  Discount
                </span>

                <span className="font-semibold text-[#5e6450]">
                  -₹{formatPrice(discount)}
                </span>
              </div>
            </div>
          </div>

          <div className="my-7 border-t border-dashed border-[#d8d5cc]" />

          {/* Final Total */}
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#77766f]">
                Total Amount
              </p>

              <h2 className="mt-2 font-serif text-3xl font-bold text-[#30362c]">
                ₹{formatPrice(finalTotal)}
              </h2>
            </div>

            <div className="rounded-full bg-[#e9ecdf] px-3 py-2 text-xs font-semibold text-[#5e6450]">
              Saved ₹{formatPrice(discount)}
            </div>
          </div>

          {/* Security */}
          <div className="mt-7 flex gap-3 rounded-2xl border border-[#e2e6d8] bg-[#f3f5ed] p-4">
            <FaShieldAlt className="mt-1 shrink-0 text-lg text-[#5e6450]" />

            <div>
              <h4 className="text-sm font-semibold text-[#30362c]">
                Secure Checkout
              </h4>

              <p className="mt-1 text-xs leading-relaxed text-[#77766f]">
                Your order details are handled securely.
                Shop with confidence at OGY Store.
              </p>
            </div>
          </div>

          {/* Payment Button */}
          <button
            disabled={!canProceed}
            onClick={() => navigate("/payment")}
            className={`mt-7 flex w-full items-center justify-center gap-3 rounded-full py-4 text-sm font-semibold uppercase tracking-[0.12em] transition-all duration-300 ${
              canProceed
                ? "bg-[#30362c] text-white hover:bg-[#5e6450] hover:shadow-lg"
                : "cursor-not-allowed bg-[#e5e3dc] text-[#99978e]"
            }`}
          >
            Proceed to Payment
            <FaArrowRight />
          </button>

          {!selectedAddress && cartItems.length > 0 && (
            <p className="mt-3 text-center text-xs text-[#a66b4f]">
              Please select a delivery address to continue.
            </p>
          )}

          <p className="mt-5 text-center text-xs leading-relaxed text-[#99978e]">
            By continuing, you agree to our Terms & Conditions.
          </p>
        </div>
      </div>
    </div>
  );
}
