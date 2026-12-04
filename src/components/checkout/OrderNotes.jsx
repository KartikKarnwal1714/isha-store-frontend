
import {
  FaRegStickyNote,
  FaGift,
  FaBell,
} from "react-icons/fa";

export default function OrderNotes() {
  return (
    <div className="rounded-3xl border border-[#e4e1da] bg-white p-5 shadow-sm sm:p-7">
      {/* Heading */}
      <div className="mb-7 flex items-center gap-4">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#f1efe9]">
          <FaRegStickyNote className="text-xl text-[#5e6450]" />
        </div>

        <div>
          <h2 className="font-serif text-2xl text-[#30362c] sm:text-3xl">
            Delivery Preferences
          </h2>
          <p className="mt-1 text-sm text-[#77766f]">
            Add special instructions for your order.
          </p>
        </div>
      </div>

      <div className="space-y-6">
        {/* Delivery instructions */}
        <div>
          <label className="mb-2 block text-sm font-semibold tracking-wide text-[#30362c]">
            Delivery Instructions
          </label>

          <textarea
            rows="4"
            placeholder="Example: Leave the package with the security guard or call before delivery."
            className="w-full resize-none rounded-2xl border border-[#e4e1da] bg-[#faf9f6] p-4 text-sm text-[#30362c] outline-none transition placeholder:text-[#aaa69c] focus:border-[#5e6450] focus:ring-2 focus:ring-[#e9e9df]"
          />
        </div>

        {/* Gift message */}
        <div>
          <label className="mb-2 block text-sm font-semibold tracking-wide text-[#30362c]">
            Gift Message
          </label>

          <textarea
            rows="3"
            placeholder="Write a personalized message..."
            className="w-full resize-none rounded-2xl border border-[#e4e1da] bg-[#faf9f6] p-4 text-sm text-[#30362c] outline-none transition placeholder:text-[#aaa69c] focus:border-[#5e6450] focus:ring-2 focus:ring-[#e9e9df]"
          />
        </div>

        {/* Additional preferences */}
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="flex cursor-pointer items-center gap-3 rounded-2xl border border-[#e4e1da] bg-[#faf9f6] p-4 transition hover:border-[#5e6450]">
            <input
              type="checkbox"
              className="h-4 w-4 accent-[#5e6450]"
            />

            <FaGift className="shrink-0 text-xl text-[#a66b4f]" />

            <span className="text-sm font-medium text-[#30362c]">
              Gift Wrap this Order
            </span>
          </label>

          <label className="flex cursor-pointer items-center gap-3 rounded-2xl border border-[#e4e1da] bg-[#faf9f6] p-4 transition hover:border-[#5e6450]">
            <input
              type="checkbox"
              className="h-4 w-4 accent-[#5e6450]"
            />

            <FaBell className="shrink-0 text-xl text-[#5e6450]" />

            <span className="text-sm font-medium text-[#30362c]">
              Notify me before delivery
            </span>
          </label>
        </div>
      </div>
    </div>
  );
}
