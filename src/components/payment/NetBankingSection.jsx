
import {
  FaUniversity,
  FaCheckCircle,
  FaSearch,
} from "react-icons/fa";
import { useState } from "react";

export default function NetBankingSection({
  selectedPayment,
  setSelectedPayment,
}) {
  const [search, setSearch] = useState("");

  const banks = [
    { id: "sbi", name: "State Bank of India", short: "SBI" },
    { id: "hdfc", name: "HDFC Bank", short: "HDFC" },
    { id: "icici", name: "ICICI Bank", short: "ICICI" },
    { id: "axis", name: "Axis Bank", short: "AXIS" },
    { id: "kotak", name: "Kotak Mahindra Bank", short: "KOTAK" },
    { id: "pnb", name: "Punjab National Bank", short: "PNB" },
    { id: "bob", name: "Bank of Baroda", short: "BOB" },
    { id: "canara", name: "Canara Bank", short: "CANARA" },
  ];

  const filteredBanks = banks.filter((bank) =>
    bank.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="rounded-3xl border border-[#e4e1da] bg-white p-5 shadow-sm sm:p-7">
      {/* Header */}
      <div className="mb-7">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#a66b4f]">
          Online banking
        </p>

        <h2 className="font-serif text-2xl text-[#30362c] sm:text-3xl">
          Net Banking
        </h2>

        <p className="mt-2 text-sm text-[#77766f]">
          Choose your bank and continue securely.
        </p>
      </div>

      {/* Search */}
      <div className="relative mb-6">
        <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-sm text-[#99968c]" />

        <input
          type="text"
          placeholder="Search your bank..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full rounded-xl border border-[#e4e1da] bg-[#faf9f6] py-3.5 pl-11 pr-4 text-sm text-[#30362c] outline-none transition placeholder:text-[#aaa69c] focus:border-[#5e6450] focus:ring-2 focus:ring-[#e9e9df]"
        />
      </div>

      {/* Banks */}
      {filteredBanks.length > 0 ? (
        <div className="grid gap-3 sm:grid-cols-2">
          {filteredBanks.map((bank) => (
            <button
              key={bank.id}
              type="button"
              onClick={() => setSelectedPayment(bank.id)}
              className={`rounded-2xl border-2 p-4 text-left transition-all duration-300 sm:p-5 ${
                selectedPayment === bank.id
                  ? "border-[#5e6450] bg-[#f1efe9]"
                  : "border-[#e4e1da] bg-white hover:border-[#b8b8a8]"
              }`}
            >
              <div className="flex items-center gap-3">
                {/* Bank label */}
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#e9e9df] text-xs font-bold tracking-wide text-[#5e6450]">
                  {bank.short}
                </div>

                <div className="min-w-0 flex-1">
                  <h3 className="text-sm font-semibold text-[#30362c]">
                    {bank.name}
                  </h3>

                  <p className="mt-1 text-xs text-[#99968c]">
                    Internet Banking
                  </p>
                </div>

                {selectedPayment === bank.id && (
                  <FaCheckCircle className="shrink-0 text-lg text-[#5e6450]" />
                )}
              </div>
            </button>
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-[#d5d2c9] bg-[#faf9f6] px-4 py-10 text-center">
          <FaUniversity className="mx-auto mb-3 text-3xl text-[#99968c]" />

          <h3 className="font-semibold text-[#30362c]">
            No banks found
          </h3>

          <p className="mt-1 text-sm text-[#77766f]">
            Try searching with another bank name.
          </p>
        </div>
      )}

      {/* Security */}
      <div className="mt-7 flex gap-4 rounded-2xl border border-[#dfe2d5] bg-[#f1f2eb] p-4 sm:p-5">
        <FaUniversity className="mt-1 shrink-0 text-2xl text-[#5e6450]" />

        <div>
          <h4 className="font-semibold text-[#30362c]">
            Secure Bank Authentication
          </h4>

          <p className="mt-2 text-sm leading-relaxed text-[#77766f]">
            You'll be redirected to your bank's secure login page to complete your payment.
          </p>
        </div>
      </div>
    </div>
  );
}
