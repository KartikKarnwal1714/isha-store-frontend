
import {
  FaMapMarkerAlt,
  FaPlus,
  FaEdit,
  FaCheckCircle,
} from "react-icons/fa";

import { Link } from "react-router-dom";
import { useCart } from "../../CartContext";

export default function DeliverySection() {
  const { selectedAddress } = useCart();

  return (
    <section className="rounded-2xl border border-[#e4e1da] bg-white p-5 sm:rounded-3xl sm:p-7">

      {/* Section heading */}
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#a66b4f]">
            Where should we deliver?
          </p>

          <h2 className="font-serif text-2xl font-medium text-[#30362c] sm:text-3xl">
            Delivery Address
          </h2>

          <p className="mt-2 text-xs leading-6 text-[#77766f] sm:text-sm">
            Select where you would like your order delivered.
          </p>
        </div>

        <Link
          to="/addresses"
          className="inline-flex w-fit items-center justify-center gap-2 rounded-full bg-[#30362c] px-5 py-3 text-xs font-semibold uppercase tracking-wider text-white transition duration-300 hover:bg-[#5e6450]"
        >
          <FaPlus className="text-[10px]" />
          {selectedAddress ? "Change Address" : "Add Address"}
        </Link>
      </div>

      {/* No address selected */}
      {!selectedAddress && (
        <div className="rounded-2xl border border-dashed border-[#d8d5cb] bg-[#faf9f6] px-5 py-10 text-center sm:px-8 sm:py-14">
          <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-[#f1efe9] text-[#5e6450]">
            <FaMapMarkerAlt className="text-xl" />
          </div>

          <h3 className="font-serif text-xl font-medium text-[#30362c] sm:text-2xl">
            No Delivery Address Selected
          </h3>

          <p className="mx-auto mt-3 max-w-md text-xs leading-6 text-[#77766f] sm:text-sm">
            Please add or select a delivery address before
            proceeding with your order.
          </p>

          <Link
            to="/addresses"
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#30362c] px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white transition duration-300 hover:bg-[#5e6450]"
          >
            <FaPlus className="text-[10px]" />
            Add Delivery Address
          </Link>
        </div>
      )}

      {/* Selected address */}
      {selectedAddress && (
        <div className="rounded-2xl border border-[#aeb19f] bg-[#faf9f6] p-4 sm:p-6">

          <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">

            <div className="flex min-w-0 gap-3 sm:gap-4">

              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#30362c] text-white sm:h-12 sm:w-12">
                <FaMapMarkerAlt className="text-base" />
              </div>

              <div className="min-w-0 flex-1">

                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-serif text-xl font-medium text-[#30362c] sm:text-2xl">
                    {selectedAddress.fullName}
                  </h3>

                  {selectedAddress.addressType && (
                    <span className="rounded-full bg-[#e9e9df] px-3 py-1 text-[9px] font-semibold uppercase tracking-wider text-[#5e6450]">
                      {selectedAddress.addressType}
                    </span>
                  )}
                </div>

                <p className="mt-3 text-xs leading-6 text-[#77766f] sm:text-sm">
                  {selectedAddress.house}

                  {selectedAddress.area &&
                    `, ${selectedAddress.area}`}

                  {selectedAddress.landmark &&
                    `, ${selectedAddress.landmark}`}

                  <br />

                  {selectedAddress.city},{" "}
                  {selectedAddress.state} -{" "}
                  {selectedAddress.pincode}
                </p>

                <p className="mt-3 text-xs font-medium text-[#30362c] sm:text-sm">
                  Phone: {selectedAddress.phone}
                </p>

              </div>
            </div>

            <Link
              to="/addresses"
              className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full border border-[#d8d5cb] px-4 py-2.5 text-[10px] font-semibold uppercase tracking-wider text-[#30362c] transition duration-300 hover:border-[#30362c] hover:bg-[#f1efe9]"
            >
              <FaEdit />
              Change
            </Link>

          </div>

          {/* Confirmation */}
          <div className="mt-6 flex items-center gap-2 border-t border-[#e4e1da] pt-4 text-xs font-medium text-[#5e6450]">
            <FaCheckCircle className="text-sm" />
            Delivery address selected
          </div>

        </div>
      )}
    </section>
  );
}
