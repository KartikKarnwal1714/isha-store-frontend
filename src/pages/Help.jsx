
import { Link } from "react-router-dom";
import {
  FaArrowLeft,
  FaHeadset,
  FaClock,
  FaEnvelope,
  FaBox,
  FaCreditCard,
  FaTruck,
  FaUndoAlt,
} from "react-icons/fa";

export default function Help() {
  const supportTopics = [
    {
      icon: <FaBox />,
      title: "Orders",
      description: "Help with placing and tracking your orders.",
    },
    {
      icon: <FaCreditCard />,
      title: "Payments",
      description: "Questions about payments and transactions.",
    },
    {
      icon: <FaTruck />,
      title: "Delivery",
      description: "Assistance with shipping and delivery updates.",
    },
    {
      icon: <FaUndoAlt />,
      title: "Returns & Exchanges",
      description: "Support with returns, exchanges and refunds.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#faf9f6] px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">

        <Link
          to="/"
          className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-[#5e6450] transition hover:text-[#30362c]"
        >
          <FaArrowLeft />
          Back to Home
        </Link>

        <div className="overflow-hidden rounded-3xl border border-[#e4e1da] bg-white shadow-sm">

          <div className="bg-[#30362c] px-6 py-12 text-center sm:px-10">
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-white/10 text-2xl text-[#d6c7a1]">
              <FaHeadset />
            </div>

            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-[#c8cbb8]">
              We're Here to Help
            </p>

            <h1 className="font-serif text-4xl text-[#faf9f6] sm:text-5xl">
              Help Center
            </h1>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#deded4] sm:text-base">
              Need assistance with your shopping experience? Our support team
              is here to make things easier.
            </p>
          </div>

          <div className="p-6 sm:p-10">

            <div className="mb-10">
              <h2 className="mb-6 font-serif text-2xl text-[#30362c]">
                How Can We Help?
              </h2>

              <div className="grid gap-4 sm:grid-cols-2">
                {supportTopics.map((topic) => (
                  <div
                    key={topic.title}
                    className="flex gap-4 rounded-2xl border border-[#e4e1da] bg-[#faf9f6] p-5 transition hover:border-[#aeb39e]"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#e9ebdf] text-lg text-[#5e6450]">
                      {topic.icon}
                    </div>

                    <div>
                      <h3 className="font-semibold text-[#30362c]">
                        {topic.title}
                      </h3>
                      <p className="mt-1 text-sm leading-6 text-[#77766f]">
                        {topic.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="border-t border-[#e4e1da] pt-8">
              <h2 className="mb-6 font-serif text-2xl text-[#30362c]">
                Contact Support
              </h2>

              <div className="grid gap-4 sm:grid-cols-2">

                <div className="rounded-2xl bg-[#f1efe9] p-5">
                  <div className="mb-3 flex items-center gap-3 text-[#5e6450]">
                    <FaClock className="text-lg" />
                    <h3 className="font-semibold text-[#30362c]">
                      Support Hours
                    </h3>
                  </div>
                  <p className="text-sm text-[#77766f]">
                    Monday to Sunday
                  </p>
                  <p className="mt-1 font-medium text-[#30362c]">
                    10 AM to 7 PM
                  </p>
                </div>

                <div className="rounded-2xl bg-[#f1efe9] p-5">
                  <div className="mb-3 flex items-center gap-3 text-[#5e6450]">
                    <FaEnvelope className="text-lg" />
                    <h3 className="font-semibold text-[#30362c]">
                      Email Support
                    </h3>
                  </div>
                  <a
                    href="mailto:support@ishastore.com"
                    className="break-all text-sm font-medium text-[#5e6450] transition hover:text-[#30362c]"
                  >
                    support@ishastore.com
                  </a>
                </div>

              </div>
            </div>

            <div className="mt-8 rounded-2xl border border-[#e4e1da] p-6 text-center">
              <h3 className="font-serif text-xl text-[#30362c]">
                We're Happy to Assist You
              </h3>
              <p className="mt-2 text-sm leading-6 text-[#77766f]">
                Contact our support team for help with your order, payment,
                return, exchange or delivery.
              </p>

              <a
                href="mailto:support@ishastore.com"
                className="mt-5 inline-flex items-center justify-center gap-2 rounded-full bg-[#30362c] px-7 py-3 text-sm font-semibold text-white transition hover:bg-[#5e6450]"
              >
                <FaEnvelope />
                Contact Support
              </a>
            </div>

            <div className="mt-8 text-center">
              <Link
                to="/"
                className="inline-block rounded-full border border-[#30362c] px-7 py-3 text-sm font-semibold text-[#30362c] transition hover:bg-[#30362c] hover:text-white"
              >
                Continue Shopping
              </Link>
            </div>

          </div>
        </div>

        <p className="mt-6 text-center text-xs tracking-wide text-[#929087]">
          OGY STORE · HERE TO MAKE YOUR EXPERIENCE BETTER
        </p>
      </div>
    </div>
  );
}
