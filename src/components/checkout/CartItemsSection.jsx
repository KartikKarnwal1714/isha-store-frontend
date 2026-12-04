
import {
  FaTrash,
  FaMinus,
  FaPlus,
  FaTruck,
  FaShoppingCart,
} from "react-icons/fa";

import { useCart } from "../../CartContext";

export default function CartItemsSection() {
  const {
    cartItems,
    removeFromCart,
    updateQuantity,
  } = useCart();

  const getPrice = (item) =>
    Number(
      item.price ||
      item.selectedSize?.price ||
      item.minimumPrice ||
      item.colors?.[0]?.sizes?.[0]?.price ||
      0
    );

  const getOriginalPrice = (item) =>
    Number(
      item.originalPrice ||
      item.selectedSize?.originalPrice ||
      item.minimumOriginalPrice ||
      item.colors?.[0]?.sizes?.[0]?.originalPrice ||
      getPrice(item)
    );

  if (cartItems.length === 0) {
    return (
      <section className="rounded-2xl border border-[#e4e1da] bg-white p-8 text-center sm:rounded-3xl sm:p-12">
        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[#f1efe9] text-2xl text-[#5e6450]">
          <FaShoppingCart />
        </div>

        <h2 className="font-serif text-2xl font-medium text-[#30362c] sm:text-3xl">
          Your Shopping Bag is Empty
        </h2>

        <p className="mt-3 text-sm leading-6 text-[#77766f]">
          Add some beautiful pieces to your bag to continue shopping.
        </p>
      </section>
    );
  }

  return (
    <section className="rounded-2xl border border-[#e4e1da] bg-white p-4 sm:rounded-3xl sm:p-7">

      {/* Section heading */}
      <div className="mb-6 flex items-center justify-between border-b border-[#e4e1da] pb-5 sm:mb-8">
        <div>
          <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#a66b4f]">
            Your Selection
          </p>

          <h2 className="font-serif text-2xl font-medium text-[#30362c] sm:text-3xl">
            Shopping Bag
          </h2>

          <p className="mt-2 text-xs text-[#77766f] sm:text-sm">
            {cartItems.length} {cartItems.length === 1 ? "Item" : "Items"} in your bag
          </p>
        </div>

        <div className="hidden h-12 w-12 items-center justify-center rounded-full bg-[#f1efe9] text-[#5e6450] sm:flex">
          <FaShoppingCart />
        </div>
      </div>

      {/* Cart products */}
      <div className="space-y-5">
        {cartItems.map((item) => {
          const price = getPrice(item);
          const originalPrice = getOriginalPrice(item);

          const discount =
            originalPrice > price
              ? Math.round(
                  ((originalPrice - price) / originalPrice) * 100
                )
              : 0;

          const productName = item.title || item.name || "Product";

          const productImage =
            item.images?.[0] ||
            item.image ||
            item.colors?.[0]?.images?.[0] ||
            "https://placehold.co/300x400?text=No+Image";

          const selectedColor =
            typeof item.selectedColor === "object"
              ? item.selectedColor?.colorName
              : item.selectedColor;

          const selectedSize =
            typeof item.selectedSize === "object"
              ? item.selectedSize?.size
              : item.selectedSize;

          return (
            <article
              key={`${item._id}-${selectedSize || ""}-${selectedColor || ""}`}
              className="group rounded-2xl border border-[#e4e1da] bg-[#faf9f6] p-3 transition duration-300 hover:border-[#c8c8b9] sm:p-5"
            >
              <div className="flex flex-col gap-4 sm:flex-row sm:gap-5">

                {/* Product image */}
                <div className="relative h-52 w-full shrink-0 overflow-hidden rounded-xl bg-[#f1efe9] sm:h-44 sm:w-36">
                  <img
                    src={productImage}
                    alt={productName}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />

                  {discount > 0 && (
                    <span className="absolute left-2 top-2 rounded-full bg-[#a66b4f] px-3 py-1 text-[9px] font-semibold uppercase tracking-wider text-white">
                      {discount}% OFF
                    </span>
                  )}
                </div>

                {/* Product information */}
                <div className="min-w-0 flex-1">

                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      {item.brand && (
                        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#a66b4f]">
                          {item.brand}
                        </p>
                      )}

                      <h3 className="mt-1 font-serif text-xl font-medium leading-snug text-[#30362c] sm:text-2xl">
                        {productName}
                      </h3>

                      {item.category && (
                        <p className="mt-1 text-xs text-[#77766f]">
                          {item.category}
                        </p>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => removeFromCart(item._id)}
                      aria-label={`Remove ${productName} from cart`}
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#e4e1da] bg-white text-[#77766f] transition hover:border-[#a66b4f] hover:bg-[#a66b4f] hover:text-white"
                    >
                      <FaTrash className="text-xs" />
                    </button>
                  </div>

                  {/* Colour and size */}
                  {(selectedColor || selectedSize) && (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {selectedColor && (
                        <span className="rounded-full border border-[#e4e1da] bg-white px-3 py-1.5 text-[10px] text-[#5e6450] sm:text-xs">
                          Colour: {selectedColor}
                        </span>
                      )}

                      {selectedSize && (
                        <span className="rounded-full border border-[#e4e1da] bg-white px-3 py-1.5 text-[10px] text-[#5e6450] sm:text-xs">
                          Size: {selectedSize}
                        </span>
                      )}
                    </div>
                  )}

                  {/* Quantity and price */}
                  <div className="mt-5 flex flex-wrap items-center justify-between gap-4">

                    <div>
                      <p className="mb-2 text-[9px] font-semibold uppercase tracking-[0.2em] text-[#77766f]">
                        Quantity
                      </p>

                      <div className="inline-flex items-center gap-4 rounded-full border border-[#d8d5cb] bg-white px-3 py-1.5">
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item._id, "decrease")
                          }
                          aria-label="Decrease quantity"
                          className="flex h-6 w-6 items-center justify-center rounded-full text-[#5e6450] transition hover:bg-[#f1efe9]"
                        >
                          <FaMinus className="text-[9px]" />
                        </button>

                        <span className="min-w-4 text-center text-sm font-semibold tabular-nums text-[#30362c]">
                          {item.quantity}
                        </span>

                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item._id, "increase")
                          }
                          aria-label="Increase quantity"
                          className="flex h-6 w-6 items-center justify-center rounded-full text-[#5e6450] transition hover:bg-[#f1efe9]"
                        >
                          <FaPlus className="text-[9px]" />
                        </button>
                      </div>
                    </div>

                    <div className="text-right">
                      <p className="mb-1 text-[9px] font-semibold uppercase tracking-[0.2em] text-[#77766f]">
                        Item Total
                      </p>

                      <div className="flex flex-wrap items-center justify-end gap-2">
                        <span className="font-serif text-xl font-medium text-[#30362c] sm:text-2xl">
                          ₹{(price * item.quantity).toLocaleString("en-IN")}
                        </span>

                        {originalPrice > price && (
                          <span className="text-xs text-[#99968e] line-through">
                            ₹{(originalPrice * item.quantity).toLocaleString("en-IN")}
                          </span>
                        )}
                      </div>

                      <p className="mt-1 text-[10px] text-[#77766f]">
                        ₹{price.toLocaleString("en-IN")} per item
                      </p>
                    </div>

                  </div>

                  {/* Delivery information */}
                  <div className="mt-5 flex items-center gap-2 border-t border-[#e4e1da] pt-4 text-[10px] font-medium text-[#5e6450] sm:text-xs">
                    <FaTruck className="shrink-0 text-[#a66b4f]" />
                    <span>Delivery information available at checkout</span>
                  </div>

                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
