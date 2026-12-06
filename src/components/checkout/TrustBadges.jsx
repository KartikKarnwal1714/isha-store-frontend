
import {
  FaShieldAlt,
  FaUndo,
  FaTruck,
  FaMoneyBillWave,
} from "react-icons/fa";

const badges = [
  {
    icon: <FaShieldAlt />,
    title: "100% Secure Payment",
    description:
      "Your payment is protected with bank-level encryption.",
  },
  {
    icon: <FaTruck />,
    title: "Fast Delivery",
    description:
      "Orders are dispatched within 24 hours.",
  },
  {
    icon: <FaUndo />,
    title: "Easy Returns",
    description:
      "Return eligible products within 10 days.",
  },
  {
    icon: <FaMoneyBillWave />,
    title: "Cash on Delivery",
    description:
      "Pay after receiving your order.",
  },
];

export default function TrustBadges() {
  return (
    <div className="rounded-3xl border border-[#e4e1da] bg-white p-5 shadow-sm sm:p-7">
      {/* Section heading */}
      <div className="mb-6">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#a66b4f]">
          Shop with confidence
        </p>

        <h2 className="font-serif text-2xl text-[#30362c] sm:text-3xl">
          Why Shop With Us?
        </h2>

        <p className="mt-2 text-sm text-[#77766f]">
          A thoughtful shopping experience, from checkout to delivery.
        </p>
      </div>

      {/* Trust features */}
      <div className="grid gap-4 sm:grid-cols-2">
        {badges.map((item, index) => (
          <div
            key={index}
            className="group flex gap-4 rounded-2xl border border-[#e4e1da] bg-[#faf9f6] p-4 transition-all duration-300 hover:border-[#5e6450] hover:bg-[#f1efe9] sm:p-5"
          >
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#e9e9df] text-xl text-[#5e6450] transition-colors duration-300 group-hover:bg-[#30362c] group-hover:text-white">
              {item.icon}
            </div>

            <div>
              <h3 className="text-base font-semibold text-[#30362c]">
                {item.title}
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-[#77766f]">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
