
import {
  FaLock,
  FaShieldAlt,
  FaUndo,
  FaHeadset,
  FaCheckCircle,
  FaTruck,
} from "react-icons/fa";

export default function SecurityInfo() {
  const features = [
    {
      icon: <FaLock />,
      title: "256-bit SSL Encryption",
      description:
        "Your payment information is encrypted using industry-standard SSL technology.",
    },
    {
      icon: <FaShieldAlt />,
      title: "PCI DSS Compliant",
      description:
        "Card transactions are processed securely through certified payment gateways.",
    },
    {
      icon: <FaUndo />,
      title: "Easy Refund Policy",
      description:
        "Eligible refunds are processed to your original payment method.",
    },
    {
      icon: <FaTruck />,
      title: "Safe Delivery",
      description:
        "Orders are securely packed and delivered through trusted courier partners.",
    },
    {
      icon: <FaHeadset />,
      title: "Customer Support",
      description:
        "Our support team is available to help with your order or payment queries.",
    },
    {
      icon: <FaCheckCircle />,
      title: "Trusted Checkout",
      description:
        "Enjoy a smooth shopping experience with our secure checkout process.",
    },
  ];

  return (
    <section className="rounded-3xl border border-[#e4e1da] bg-white p-5 shadow-sm sm:p-8">

      {/* Header */}
      <div className="mb-10 text-center">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#f1f2eb]">
          <FaShieldAlt className="text-4xl text-[#5e6450]" />
        </div>

        <p className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-[#a66b4f]">
          Your safety matters
        </p>

        <h2 className="mt-3 font-serif text-3xl text-[#30362c] sm:text-4xl">
          Shop With Confidence
        </h2>

        <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[#77766f]">
          We take your privacy and security seriously. Enjoy a comfortable
          shopping experience with secure payment technology and reliable
          delivery support.
        </p>
      </div>

      {/* Security Features */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((feature, index) => (
          <div
            key={index}
            className="group rounded-2xl border border-[#e4e1da] bg-[#faf9f6] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#c9cbbd] hover:shadow-md"
          >
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#f1f2eb] text-2xl text-[#5e6450] transition-colors duration-300 group-hover:bg-[#30362c] group-hover:text-white">
              {feature.icon}
            </div>

            <h3 className="font-serif text-lg text-[#30362c]">
              {feature.title}
            </h3>

            <p className="mt-3 text-sm leading-7 text-[#77766f]">
              {feature.description}
            </p>
          </div>
        ))}
      </div>

      {/* Bottom Banner */}
      <div className="mt-10 overflow-hidden rounded-3xl bg-[#30362c] px-6 py-9 text-center text-white sm:px-10">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-white/20 bg-white/10">
          <FaLock className="text-3xl text-[#d2b49f]" />
        </div>

        <p className="mt-5 text-xs font-semibold uppercase tracking-[0.2em] text-[#d2b49f]">
          Protected shopping experience
        </p>

        <h3 className="mt-3 font-serif text-2xl sm:text-3xl">
          Your Security Comes First
        </h3>

        <p className="mx-auto mt-4 max-w-3xl text-sm leading-7 text-white/65">
          Your personal information is handled with care. We use secure
          payment infrastructure to help protect your information throughout
          the checkout experience.
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-5 text-xs font-medium text-white/75">
          <span className="flex items-center gap-2">
            <FaCheckCircle className="text-[#b9c0a6]" />
            Secure Checkout
          </span>

          <span className="flex items-center gap-2">
            <FaCheckCircle className="text-[#b9c0a6]" />
            Safe Delivery
          </span>

          <span className="flex items-center gap-2">
            <FaCheckCircle className="text-[#b9c0a6]" />
            Customer Support
          </span>
        </div>
      </div>
    </section>
  );
}
