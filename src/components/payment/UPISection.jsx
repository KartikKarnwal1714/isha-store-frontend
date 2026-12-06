
import { useState } from "react";

import {
  FaGooglePay,
  FaMobileAlt,
  FaCheckCircle,
} from "react-icons/fa";

export default function UPISection({
  selectedPayment,
  setSelectedPayment,
}) {
  const [upiId, setUpiId] = useState("");

  const upiApps = [
    {
      id: "gpay",
      name: "Google Pay",
      icon: <FaGooglePay className="text-3xl text-[#4285f4]" />,
      recommended: true,
    },
    {
      id: "phonepe",
      name: "PhonePe",
      logo: "💜",
      recommended: true,
    },
    {
      id: "paytm",
      name: "Paytm",
      logo: "💙",
      recommended: false,
    },
    {
      id: "bhim",
      name: "BHIM UPI",
      logo: "🇮🇳",
      recommended: false,
    },
  ];

  return (
    <div className="rounded-3xl border border-[#e4e1da] bg-white p-5 shadow-sm sm:p-7">

      {/* Header */}
      <div className="mb-7">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a66b4f]">
          Quick & convenient
        </p>

        <h2 className="mt-3 font-serif text-2xl text-[#30362c] sm:text-3xl">
          Pay Using UPI
        </h2>

        <p className="mt-2 text-sm leading-6 text-[#77766f]">
          Choose your preferred UPI application or enter your UPI ID.
        </p>
      </div>

      {/* UPI Apps */}
      <div className="grid gap-4 sm:grid-cols-2">
        {upiApps.map((app) => (
          <button
            key={app.id}
            type="button"
            onClick={() => setSelectedPayment(app.id)}
            className={`relative rounded-2xl border p-5 text-left transition-all duration-300 hover:-translate-y-0.5 hover:shadow-sm ${
              selectedPayment === app.id
                ? "border-[#5e6450] bg-[#f1f2eb] ring-1 ring-[#5e6450]"
                : "border-[#e4e1da] bg-[#faf9f6] hover:border-[#b8bba9]"
            }`}
          >
            {/* Recommended */}
            {app.recommended && (
              <span className="absolute right-3 top-3 rounded-full bg-[#e9eadf] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#5e6450]">
                Recommended
              </span>
            )}

            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-white shadow-sm">
                {app.icon ? (
                  app.icon
                ) : (
                  <span className="text-3xl">{app.logo}</span>
                )}
              </div>

              <div className="min-w-0 flex-1">
                <h3 className="font-semibold text-[#30362c]">
                  {app.name}
                </h3>

                <p className="mt-1 text-xs text-[#77766f]">
                  Pay instantly
                </p>
              </div>

              <div className="shrink-0">
                {selectedPayment === app.id && (
                  <FaCheckCircle className="text-xl text-[#5e6450]" />
                )}
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Divider */}
      <div className="my-8 flex items-center gap-4">
        <div className="h-px flex-1 bg-[#e4e1da]" />

        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#99968c]">
          Or pay with UPI ID
        </span>

        <div className="h-px flex-1 bg-[#e4e1da]" />
      </div>

      {/* UPI ID */}
      <div>
        <label className="mb-3 block text-sm font-semibold text-[#30362c]">
          Enter Your UPI ID
        </label>

        <div className="flex overflow-hidden rounded-xl border border-[#e4e1da] bg-[#faf9f6] transition-colors focus-within:border-[#5e6450]">
          <div className="flex items-center justify-center border-r border-[#e4e1da] bg-[#f1f2eb] px-4">
            <FaMobileAlt className="text-lg text-[#5e6450]" />
          </div>

          <input
            type="text"
            placeholder="example@upi"
            value={upiId}
            onChange={(e) => {
              setUpiId(e.target.value);
              setSelectedPayment("upiId");
            }}
            className="min-w-0 flex-1 bg-transparent px-4 py-4 text-sm text-[#30362c] outline-none placeholder:text-[#aaa79d]"
          />
        </div>

        <p className="mt-3 text-xs leading-5 text-[#99968c]">
          Example: 9876543210@upi
        </p>
      </div>

      {/* Selection Information */}
      {selectedPayment && (
        <div className="mt-6 flex items-center gap-3 rounded-xl border border-[#dfe2d5] bg-[#f1f2eb] p-4">
          <FaCheckCircle className="shrink-0 text-[#5e6450]" />

          <p className="text-sm text-[#5e6450]">
            {selectedPayment === "upiId"
              ? "UPI ID payment selected."
              : `${upiApps.find((app) => app.id === selectedPayment)?.name || "UPI"} selected.`}
          </p>
        </div>
      )}
    </div>
  );
}
