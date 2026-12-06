
import PaymentHeader from "../components/payment/PaymentHeader";
import PaymentMethods from "../components/payment/PaymentMethods";
import PaymentSummary from "../components/payment/PaymentSummary";

export default function Payment() {
  return (
    <div className="min-h-screen bg-[#faf9f6]">
      <PaymentHeader />

      <main className="mx-auto max-w-7xl px-4 py-7 sm:px-6 sm:py-10">
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-3 lg:gap-8">

          {/* LEFT: PAYMENT METHODS */}
          <section className="min-w-0 lg:col-span-2">
            <PaymentMethods />
          </section>

          {/* RIGHT: PAYMENT SUMMARY */}
          <aside className="min-w-0 lg:sticky lg:top-24">
            <PaymentSummary />
          </aside>

        </div>
      </main>
    </div>
  );
}
