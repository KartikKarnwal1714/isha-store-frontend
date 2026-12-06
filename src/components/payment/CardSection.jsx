
import { useState } from "react";
import {
  FaCreditCard,
  FaLock,
  FaCheckCircle,
} from "react-icons/fa";

export default function CardSection({
  selectedPayment,
  setSelectedPayment,
}) {
  const [cardNumber, setCardNumber] = useState("");
  const [cardName, setCardName] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");
  const [saveCard, setSaveCard] = useState(true);

  const formatCardNumber = (value) => {
    const numbers = value.replace(/\D/g, "").slice(0, 16);
    return numbers.replace(/(.{4})/g, "$1 ").trim();
  };

  const inputStyle =
    "w-full rounded-xl border border-[#e4e1da] bg-[#faf9f6] px-4 py-3.5 text-sm text-[#30362c] outline-none transition placeholder:text-[#aaa69c] focus:border-[#5e6450] focus:ring-2 focus:ring-[#e9e9df]";

  const labelStyle =
    "mb-2 block text-sm font-semibold text-[#30362c]";

  return (
    <div className="rounded-3xl border border-[#e4e1da] bg-white p-5 shadow-sm sm:p-7">
      {/* Header */}
      <div className="mb-7">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#a66b4f]">
          Payment method
        </p>

        <h2 className="font-serif text-2xl text-[#30362c] sm:text-3xl">
          Credit / Debit Card
        </h2>

        <p className="mt-2 text-sm text-[#77766f]">
          Pay securely using your card.
        </p>
      </div>

      {/* Saved Card */}
      <button
        type="button"
        onClick={() => setSelectedPayment("saved-card")}
        className={`w-full rounded-2xl border-2 p-4 text-left transition-all duration-300 sm:p-5 ${
          selectedPayment === "saved-card"
            ? "border-[#5e6450] bg-[#f1efe9]"
            : "border-[#e4e1da] bg-white hover:border-[#b8b8a8]"
        }`}
      >
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#e9e9df]">
              <FaCreditCard className="text-xl text-[#5e6450]" />
            </div>

            <div>
              <h3 className="font-semibold text-[#30362c]">
                Visa ending in 4821
              </h3>

              <p className="mt-1 text-sm text-[#77766f]">
                Expires 08/29
              </p>
            </div>
          </div>

          {selectedPayment === "saved-card" && (
            <FaCheckCircle className="shrink-0 text-xl text-[#5e6450]" />
          )}
        </div>
      </button>

      {/* Divider */}
      <div className="my-8 flex items-center gap-3">
        <div className="h-px flex-1 bg-[#e4e1da]" />

        <span className="text-center text-[10px] font-semibold tracking-[0.15em] text-[#99968c] sm:text-xs">
          OR PAY WITH NEW CARD
        </span>

        <div className="h-px flex-1 bg-[#e4e1da]" />
      </div>

      {/* Card Number */}
      <div className="mb-5">
        <label className={labelStyle}>Card Number</label>

        <input
          type="text"
          inputMode="numeric"
          placeholder="1234 5678 9012 3456"
          value={cardNumber}
          onChange={(e) => {
            setCardNumber(formatCardNumber(e.target.value));
            setSelectedPayment("new-card");
          }}
          className={inputStyle}
        />
      </div>

      {/* Card Holder */}
      <div className="mb-5">
        <label className={labelStyle}>Card Holder Name</label>

        <input
          type="text"
          placeholder="Name on Card"
          value={cardName}
          onChange={(e) => {
            setCardName(e.target.value);
            setSelectedPayment("new-card");
          }}
          className={inputStyle}
        />
      </div>

      {/* Expiry + CVV */}
      <div className="mb-6 grid grid-cols-2 gap-4">
        <div>
          <label className={labelStyle}>Expiry</label>

          <input
            type="text"
            placeholder="MM/YY"
            value={expiry}
            onChange={(e) => {
              setExpiry(e.target.value);
              setSelectedPayment("new-card");
            }}
            className={inputStyle}
          />
        </div>

        <div>
          <label className={labelStyle}>CVV</label>

          <input
            type="password"
            inputMode="numeric"
            maxLength={3}
            placeholder="***"
            value={cvv}
            onChange={(e) => {
              setCvv(e.target.value);
              setSelectedPayment("new-card");
            }}
            className={inputStyle}
          />
        </div>
      </div>

      {/* Save Card */}
      <label className="mb-6 flex cursor-pointer items-center gap-3">
        <input
          type="checkbox"
          checked={saveCard}
          onChange={() => setSaveCard(!saveCard)}
          className="h-4 w-4 accent-[#5e6450]"
        />

        <span className="text-sm font-medium text-[#55564d]">
          Save this card for future payments
        </span>
      </label>

      {/* Security */}
      <div className="flex gap-3 rounded-2xl border border-[#dfe2d5] bg-[#f1f2eb] p-4">
        <FaLock className="mt-1 shrink-0 text-[#5e6450]" />

        <div>
          <h4 className="text-sm font-semibold text-[#30362c]">
            Secure Payment
          </h4>

          <p className="mt-1 text-sm leading-relaxed text-[#77766f]">
            Your card details are encrypted and never stored on our servers.
          </p>
        </div>
      </div>
    </div>
  );
}
