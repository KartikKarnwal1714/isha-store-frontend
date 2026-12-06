
import { useState } from "react";
import {
  FaMobileAlt,
  FaCreditCard,
  FaUniversity,
  FaWallet,
  FaMoneyBillWave,
} from "react-icons/fa";

import { useCart } from "../../CartContext";

import UPISection from "./UPISection";
import CardSection from "./CardSection";
import NetBankingSection from "./NetBankingSection";
import WalletSection from "./WalletSection";
import CODSection from "./CODSection";

export default function PaymentMethods() {
  const [activeMethod, setActiveMethod] = useState("upi");

  const {
    paymentMethod,
    setPaymentMethod,
  } = useCart();

  const methods = [
    {
      id: "upi",
      title: "UPI",
      subtitle: "Google Pay, PhonePe",
      icon: <FaMobileAlt />,
    },
    {
      id: "card",
      title: "Credit / Debit Card",
      subtitle: "Visa, Mastercard",
      icon: <FaCreditCard />,
    },
    {
      id: "bank",
      title: "Net Banking",
      subtitle: "All major banks",
      icon: <FaUniversity />,
    },
    {
      id: "wallet",
      title: "Wallet",
      subtitle: "Digital wallets",
      icon: <FaWallet />,
    },
    {
      id: "cod",
      title: "Cash on Delivery",
      subtitle: "Pay at your doorstep",
      icon: <FaMoneyBillWave />,
    },
  ];

  return (
    <div className="overflow-hidden rounded-3xl border border-[#e4e1da] bg-white shadow-sm">
      <div className="grid md:grid-cols-3">

        {/* LEFT PAYMENT MENU */}
        <div className="border-b border-[#e4e1da] bg-[#faf9f6] p-4 md:border-b-0 md:border-r md:p-5">
          <div className="mb-5 px-2 pt-2">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#a66b4f]">
              Payment options
            </p>

            <h2 className="mt-2 font-serif text-2xl text-[#30362c]">
              Choose Method
            </h2>

            <p className="mt-1 text-xs text-[#77766f]">
              Select how you'd like to pay.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2 md:grid-cols-1">
            {methods.map((method) => (
              <button
                key={method.id}
                type="button"
                onClick={() => setActiveMethod(method.id)}
                className={`flex min-w-0 items-center gap-3 rounded-2xl border p-3 text-left transition-all duration-300 sm:p-4 ${
                  activeMethod === method.id
                    ? "border-[#30362c] bg-[#30362c] text-white shadow-sm"
                    : "border-[#e4e1da] bg-white text-[#30362c] hover:border-[#5e6450] hover:bg-[#f1efe9]"
                }`}
              >
                <span
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-lg ${
                    activeMethod === method.id
                      ? "bg-white/15 text-white"
                      : "bg-[#f1efe9] text-[#5e6450]"
                  }`}
                >
                  {method.icon}
                </span>

                <span className="min-w-0 flex-1">
                  <span className="block text-xs font-semibold leading-snug sm:text-sm">
                    {method.title}
                  </span>

                  <span
                    className={`mt-1 hidden text-[11px] sm:block ${
                      activeMethod === method.id
                        ? "text-white/65"
                        : "text-[#99968c]"
                    }`}
                  >
                    {method.subtitle}
                  </span>
                </span>

                {activeMethod === method.id && (
                  <span className="hidden h-2 w-2 shrink-0 rounded-full bg-[#c69a7d] md:block" />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* RIGHT PAYMENT CONTENT */}
        <div className="p-4 sm:p-6 md:col-span-2 md:p-8">
          {activeMethod === "upi" && (
            <UPISection
              selectedPayment={paymentMethod}
              setSelectedPayment={setPaymentMethod}
            />
          )}

          {activeMethod === "card" && (
            <CardSection
              selectedPayment={paymentMethod}
              setSelectedPayment={setPaymentMethod}
            />
          )}

          {activeMethod === "bank" && (
            <NetBankingSection
              selectedPayment={paymentMethod}
              setSelectedPayment={setPaymentMethod}
            />
          )}

          {activeMethod === "wallet" && (
            <WalletSection
              selectedPayment={paymentMethod}
              setSelectedPayment={setPaymentMethod}
            />
          )}

          {activeMethod === "cod" && (
            <CODSection
              selectedPayment={paymentMethod}
              setSelectedPayment={setPaymentMethod}
            />
          )}
        </div>
      </div>
    </div>
  );
}
