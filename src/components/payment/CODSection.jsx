
import {
  FaMoneyBillWave,
  FaTruck,
  FaCheckCircle,
  FaExclamationTriangle,
  FaInfoCircle,
} from "react-icons/fa";

export default function CODSection({
  selectedPayment,
  setSelectedPayment,
}) {
  return (
    <div className="rounded-3xl border border-[#e4e1da] bg-white p-5 shadow-sm sm:p-7">
      {/* Header */}
      <div className="mb-7">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#a66b4f]">
          Flexible payment
        </p>

        <h2 className="font-serif text-2xl text-[#30362c] sm:text-3xl">
          Cash on Delivery
        </h2>

        <p className="mt-2 text-sm text-[#77766f]">
          Pay when your order is delivered.
        </p>
      </div>

      {/* COD Option */}
      <button
        type="button"
        onClick={() => setSelectedPayment("cod")}
        className={`w-full rounded-2xl border-2 p-4 transition-all duration-300 sm:p-6 ${
          selectedPayment === "cod"
            ? "border-[#5e6450] bg-[#f1efe9]"
            : "border-[#e4e1da] bg-white hover:border-[#b8b8a8]"
        }`}
      >
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#e9e9df] sm:h-16 sm:w-16">
            <FaMoneyBillWave className="text-2xl text-[#5e6450] sm:text-3xl" />
          </div>

          <div className="flex-1 text-left">
            <h3 className="text-base font-semibold text-[#30362c] sm:text-lg">
              Cash on Delivery
            </h3>

            <p className="mt-1 text-sm text-[#77766f]">
              Pay by cash when your order arrives.
            </p>
          </div>

          {selectedPayment === "cod" && (
            <FaCheckCircle className="shrink-0 text-2xl text-[#5e6450]" />
          )}
        </div>
      </button>

      {/* Delivery Information */}
      <div className="mt-7 flex gap-4 rounded-2xl border border-[#dfe2d5] bg-[#f1f2eb] p-4 sm:p-5">
        <FaTruck className="mt-1 shrink-0 text-2xl text-[#5e6450]" />

        <div>
          <h4 className="font-semibold text-[#30362c]">
            Delivery Information
          </h4>

          <p className="mt-2 text-sm leading-relaxed text-[#77766f]">
            Cash on Delivery is available for eligible locations only.
            Our delivery partner will collect the payment when the order is delivered.
          </p>
        </div>
      </div>

      {/* COD Charge */}
      <div className="mt-4 flex items-center justify-between gap-3 rounded-2xl border border-[#eadfd3] bg-[#faf6f1] p-4 sm:p-5">
        <div className="flex gap-3">
          <FaExclamationTriangle className="mt-1 shrink-0 text-xl text-[#a66b4f]" />

          <div>
            <h4 className="font-semibold text-[#30362c]">
              Cash Handling Charge
            </h4>

            <p className="mt-1 text-sm text-[#77766f]">
              Some orders may include a small COD handling fee.
            </p>
          </div>
        </div>

        <span className="font-serif text-xl font-semibold text-[#30362c]">
          ₹0
        </span>
      </div>

      {/* Important Note */}
      <div className="mt-4 flex gap-4 rounded-2xl border border-[#e4e1da] bg-[#faf9f6] p-4 sm:p-5">
        <FaInfoCircle className="mt-1 shrink-0 text-xl text-[#5e6450]" />

        <div>
          <h4 className="font-semibold text-[#30362c]">
            Important Information
          </h4>

          <ul className="mt-3 list-inside list-disc space-y-2 text-sm leading-relaxed text-[#77766f]">
            <li>Keep the exact payment amount ready.</li>

            <li>
              Please verify the package before accepting it if allowed by the seller.
            </li>

            <li>
              A valid OTP or signature may be required at delivery.
            </li>

            <li>
              COD availability depends on your delivery address.
            </li>
          </ul>
        </div>
      </div>

      {/* Terms */}
      <div className="mt-5 rounded-2xl border border-[#e4e1da] bg-white p-4">
        <p className="text-sm leading-relaxed text-[#77766f]">
          By choosing Cash on Delivery, you agree to make the payment
          at the time of delivery. Failure to accept the shipment may
          affect the availability of Cash on Delivery for future orders.
        </p>
      </div>
    </div>
  );
}
