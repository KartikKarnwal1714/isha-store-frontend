
import {
  FaTruck,
  FaBoxOpen,
  FaUndoAlt,
  FaBolt,
} from "react-icons/fa";

export default function DeliveryEstimate() {
  return (
    <section className="overflow-hidden rounded-2xl border border-[#e4e1da] bg-[#f1efe9] p-5 sm:rounded-3xl sm:p-7">

      {/* Delivery estimate */}
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center">

        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#30362c] text-2xl text-white sm:h-16 sm:w-16 sm:text-3xl">
          <FaTruck />
        </div>

        <div className="flex-1">
          <p className="mb-1 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#a66b4f]">
            Shipping Information
          </p>

          <h2 className="font-serif text-2xl font-medium text-[#30362c] sm:text-3xl">
            Estimated Delivery
          </h2>

          <p className="mt-2 text-xs leading-6 text-[#77766f] sm:text-sm">
            Your order is expected to arrive between
          </p>

          <p className="mt-1 font-serif text-xl font-medium text-[#5e6450] sm:text-2xl">
            28 July – 30 July
          </p>
        </div>

        <div className="hidden h-20 w-px bg-[#d8d5cb] sm:block" />

        <div className="sm:max-w-[150px]">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#d8d5cb] bg-[#faf9f6] px-4 py-2 text-[10px] font-semibold uppercase tracking-wider text-[#5e6450]">
            <FaCheckIcon />
            Safe Delivery
          </span>
        </div>
      </div>

      {/* Delivery benefits */}
      <div className="mt-7 grid gap-3 border-t border-[#d8d5cb] pt-6 sm:grid-cols-3 sm:gap-4">

        {/* Express delivery */}
        <div className="rounded-2xl border border-[#e4e1da] bg-[#faf9f6] p-5 transition duration-300 hover:border-[#aeb19f]">
          <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-[#f1efe9] text-lg text-[#a66b4f]">
            <FaBolt />
          </div>

          <h3 className="font-serif text-lg font-medium text-[#30362c]">
            Express Delivery
          </h3>

          <p className="mt-2 text-xs leading-6 text-[#77766f]">
            Get your favourite pieces delivered as early as tomorrow.
          </p>
        </div>

        {/* Free shipping */}
        <div className="rounded-2xl border border-[#e4e1da] bg-[#faf9f6] p-5 transition duration-300 hover:border-[#aeb19f]">
          <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-[#f1efe9] text-lg text-[#5e6450]">
            <FaBoxOpen />
          </div>

          <h3 className="font-serif text-lg font-medium text-[#30362c]">
            Free Shipping
          </h3>

          <p className="mt-2 text-xs leading-6 text-[#77766f]">
            Enjoy free delivery on eligible orders.
          </p>
        </div>

        {/* Easy returns */}
        <div className="rounded-2xl border border-[#e4e1da] bg-[#faf9f6] p-5 transition duration-300 hover:border-[#aeb19f]">
          <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-[#f1efe9] text-lg text-[#a66b4f]">
            <FaUndoAlt />
          </div>

          <h3 className="font-serif text-lg font-medium text-[#30362c]">
            Easy Returns
          </h3>

          <p className="mt-2 text-xs leading-6 text-[#77766f]">
            Return eligible products within 10 days after delivery.
          </p>
        </div>

      </div>
    </section>
  );
}

function FaCheckIcon() {
  return <FaBoxOpen className="text-xs" />;
}
