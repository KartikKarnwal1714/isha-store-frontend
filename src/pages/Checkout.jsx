
import CheckoutHeader from "../components/checkout/CheckoutHeader";
import DeliverySection from "../components/checkout/DeliverySection";
import CartItemsSection from "../components/checkout/CartItemsSection";
import PriceSummary from "../components/checkout/PriceSummary";
import CheckoutStepper from "../components/checkout/CheckoutStepper";
import DeliveryEstimate from "../components/checkout/DeliveryEstimate";
import TrustBadges from "../components/checkout/TrustBadges";
import OrderNotes from "../components/checkout/OrderNotes";

export default function Checkout() {
  return (
    <main className="min-h-screen bg-[#faf9f6] text-[#30362c]">
      <CheckoutHeader />

      <div className="mx-auto w-full max-w-[1440px] px-4 pt-6 sm:px-8 sm:pt-10 lg:px-12">
        <div className="mb-6 sm:mb-10">
          <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.3em] text-[#a66b4f] sm:text-xs">
            OGY Store / Secure Checkout
          </p>

          <h1 className="font-serif text-3xl font-medium tracking-tight text-[#30362c] sm:text-4xl lg:text-5xl">
            Complete Your Order
          </h1>

          <p className="mt-2 max-w-xl text-xs leading-6 text-[#77766f] sm:text-sm">
            Almost there. Review your delivery details and order
            information before completing your purchase.
          </p>
        </div>

        <div className="mb-7 border-y border-[#e4e1da] py-5 sm:mb-10 sm:py-6">
          <CheckoutStepper />
        </div>

        <div className="grid grid-cols-1 items-start gap-6 pb-12 sm:gap-8 lg:grid-cols-3 lg:gap-10">
          {/* LEFT: DELIVERY AND ORDER DETAILS */}
          <section className="min-w-0 space-y-5 sm:space-y-7 lg:col-span-2">
            <DeliverySection />

            <DeliveryEstimate />

            <CartItemsSection />

            <TrustBadges />

            <OrderNotes />
          </section>

          {/* RIGHT: ORDER PRICE SUMMARY */}
          <aside className="min-w-0 lg:sticky lg:top-28">
            <PriceSummary />
          </aside>
        </div>

        <div className="border-t border-[#e4e1da] py-5 text-center">
          <p className="text-[10px] uppercase tracking-[0.2em] text-[#77766f] sm:text-xs">
            Thank you for shopping with OGY Store
          </p>
        </div>
      </div>
    </main>
  );
}
