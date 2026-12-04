
import {
  FaShoppingCart,
  FaMapMarkerAlt,
  FaCreditCard,
  FaCheckCircle,
} from "react-icons/fa";

export default function CheckoutStepper() {
  const steps = [
    {
      id: 1,
      title: "Cart",
      icon: <FaShoppingCart />,
      status: "completed",
    },
    {
      id: 2,
      title: "Checkout",
      icon: <FaMapMarkerAlt />,
      status: "active",
    },
    {
      id: 3,
      title: "Payment",
      icon: <FaCreditCard />,
      status: "upcoming",
    },
    {
      id: 4,
      title: "Success",
      icon: <FaCheckCircle />,
      status: "upcoming",
    },
  ];

  return (
    <div className="rounded-2xl sm:rounded-3xl border border-[#e4e1da] bg-white p-4 shadow-sm sm:p-7">
      <div className="relative flex items-start justify-between">
        {steps.map((step, index) => (
          <div
            key={step.id}
            className="relative flex flex-1 flex-col items-center"
          >
            {/* Connecting line */}
            {index !== steps.length - 1 && (
              <div
                className={`absolute left-1/2 top-4 h-[2px] w-full sm:top-6 ${
                  step.status === "completed"
                    ? "bg-[#5e6450]"
                    : "bg-[#e4e1da]"
                }`}
              />
            )}

            {/* Step icon */}
            <div
              className={`relative z-10 flex h-8 w-8 items-center justify-center rounded-full text-xs transition-all duration-300 sm:h-12 sm:w-12 sm:text-base ${
                step.status === "completed"
                  ? "bg-[#5e6450] text-white"
                  : step.status === "active"
                    ? "scale-105 bg-[#30362c] text-white ring-4 ring-[#e9e9df] sm:ring-[6px]"
                    : "border border-[#e4e1da] bg-[#f1efe9] text-[#99968c]"
              }`}
            >
              {step.icon}
            </div>

            {/* Step title */}
            <p
              className={`mt-3 text-[10px] font-semibold tracking-wide sm:mt-4 sm:text-sm ${
                step.status === "active"
                  ? "text-[#30362c]"
                  : step.status === "completed"
                    ? "text-[#5e6450]"
                    : "text-[#99968c]"
              }`}
            >
              {step.title}
            </p>

            {/* Active indicator */}
            {step.status === "active" && (
              <span className="mt-1 h-1 w-5 rounded-full bg-[#a66b4f] sm:w-7" />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
