
import {
  FaWallet,
  FaCheckCircle,
  FaGift,
} from "react-icons/fa";

export default function WalletSection({
  selectedPayment,
  setSelectedPayment,
}) {
  const wallets = [
    {
      id: "amazonpay",
      name: "Amazon Pay",
      logo: "🟠",
      cashback: "5% Cashback",
    },
    {
      id: "paytm",
      name: "Paytm Wallet",
      logo: "💙",
      cashback: "₹50 Cashback",
    },
    {
      id: "phonepe",
      name: "PhonePe Wallet",
      logo: "💜",
      cashback: "Instant Payment",
    },
    {
      id: "mobikwik",
      name: "MobiKwik",
      logo: "🔵",
      cashback: "SuperCash Available",
    },
    {
      id: "freecharge",
      name: "Freecharge",
      logo: "🟢",
      cashback: "Offers Available",
    },
    {
      id: "giftcard",
      name: "Gift Card",
      logo: "🎁",
      cashback: "Redeem Balance",
    },
  ];

  return (
    <div className="rounded-3xl border border-[#e4e1da] bg-white p-5 shadow-sm sm:p-7">

      {/* Header */}
      <div className="mb-7">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a66b4f]">
          Flexible payment options
        </p>

        <h2 className="mt-3 font-serif text-2xl text-[#30362c] sm:text-3xl">
          Wallets & Gift Cards
        </h2>

        <p className="mt-2 text-sm leading-6 text-[#77766f]">
          Choose your preferred wallet to complete your purchase.
        </p>
      </div>

      {/* Wallet List */}
      <div className="grid gap-4 sm:grid-cols-2">
        {wallets.map((wallet) => (
          <button
            key={wallet.id}
            type="button"
            onClick={() => setSelectedPayment(wallet.id)}
            className={`relative rounded-2xl border p-5 text-left transition-all duration-300 hover:-translate-y-0.5 hover:shadow-sm ${
              selectedPayment === wallet.id
                ? "border-[#5e6450] bg-[#f1f2eb] ring-1 ring-[#5e6450]"
                : "border-[#e4e1da] bg-[#faf9f6] hover:border-[#b8bba9]"
            }`}
          >
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-white text-3xl shadow-sm">
                {wallet.logo}
              </div>

              <div className="min-w-0 flex-1">
                <h3 className="font-semibold text-[#30362c]">
                  {wallet.name}
                </h3>

                <p className="mt-1 text-xs font-medium text-[#5e6450]">
                  {wallet.cashback}
                </p>
              </div>

              {selectedPayment === wallet.id && (
                <FaCheckCircle className="shrink-0 text-xl text-[#5e6450]" />
              )}
            </div>
          </button>
        ))}
      </div>

      {/* Wallet Benefits */}
      <div className="mt-8 flex gap-4 rounded-2xl border border-[#e8dfd2] bg-[#faf6ef] p-5">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#eee4d7]">
          <FaGift className="text-xl text-[#a66b4f]" />
        </div>

        <div>
          <h4 className="font-semibold text-[#30362c]">
            Wallet Offers
          </h4>

          <p className="mt-2 text-sm leading-6 text-[#77766f]">
            Cashback and rewards are subject to wallet provider terms
            and may vary by offer.
          </p>
        </div>
      </div>

      {/* Security */}
      <div className="mt-4 flex gap-4 rounded-2xl border border-[#dfe2d5] bg-[#f1f2eb] p-5">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#e5e8dc]">
          <FaWallet className="text-xl text-[#5e6450]" />
        </div>

        <div>
          <h4 className="font-semibold text-[#30362c]">
            Safe & Secure
          </h4>

          <p className="mt-2 text-sm leading-6 text-[#77766f]">
            Wallet payments are intended to be processed through a
            secure payment gateway with encrypted authentication.
          </p>
        </div>
      </div>

      {/* Selected Wallet */}
      {selectedPayment && wallets.some(
        (wallet) => wallet.id === selectedPayment
      ) && (
        <div className="mt-5 flex items-center gap-3 rounded-xl border border-[#dfe2d5] bg-[#faf9f6] p-4">
          <FaCheckCircle className="shrink-0 text-[#5e6450]" />

          <p className="text-sm text-[#5e6450]">
            {wallets.find(
              (wallet) => wallet.id === selectedPayment
            )?.name}{" "}
            selected as your payment method.
          </p>
        </div>
      )}
    </div>
  );
}
