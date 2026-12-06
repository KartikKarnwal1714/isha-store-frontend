
import { useState } from "react";

import { useCart } from "../CartContext";
import { useWishlist } from "../WishlistContext";

import Navbar from "../components/Navbar";

import {
  FaHeart,
  FaChevronLeft,
  FaChevronRight,
  FaShoppingBag,
} from "react-icons/fa";

export default function Jockey() {
  const { addToCart } = useCart();

  const {
    wishlistItems,
    addToWishlist,
    removeFromWishlist,
  } = useWishlist();

  const [popupMessage, setPopupMessage] = useState("");

  const sizes = ["S", "M", "L", "XL", "XXL"];

  const products = [
    {
      id: 1,
      title: "2714 T-Shirt Jockey",
      category: "T-Shirt",
      price: 999,
      sizes,
      colors: {
        black:
          "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=1200",
        white:
          "https://images.unsplash.com/photo-1503341504253-dff4815485f1?q=80&w=1200",
        red:
          "https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=1200",
        blue:
          "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1200",
      },
    },
    {
      id: 2,
      title: "AM44 Lower",
      category: "Lower",
      price: 1499,
      sizes,
      colors: {
        black:
          "https://images.unsplash.com/photo-1506629905607-d9c36e0b7b5b?q=80&w=1200",
        gray:
          "https://images.unsplash.com/photo-1542272604-787c3835535d?q=80&w=1200",
        navy:
          "https://images.unsplash.com/photo-1523398002811-999ca8dec234?q=80&w=1200",
        green:
          "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?q=80&w=1200",
      },
    },
    {
      id: 3,
      title: "SP27 Lower Slim Fit",
      category: "Lower",
      price: 1699,
      sizes,
      colors: {
        black:
          "https://images.unsplash.com/photo-1552902865-b72c031ac5ea?q=80&w=1200",
        blue:
          "https://images.unsplash.com/photo-1514996937319-344454492b37?q=80&w=1200",
        brown:
          "https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=1200",
        gray:
          "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=1200",
      },
    },
    {
      id: 4,
      title: "3911 Polo T-Shirt",
      category: "Polo",
      price: 1299,
      sizes,
      colors: {
        black:
          "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=1200",
        yellow:
          "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=1200",
        white:
          "https://images.unsplash.com/photo-1503341504253-dff4815485f1?q=80&w=1200",
        red:
          "https://images.unsplash.com/photo-1496747611176-843222e1e57c?q=80&w=1200",
      },
    },
    {
      id: 5,
      title: "AM12 Shorts",
      category: "Shorts",
      price: 999,
      sizes,
      colors: {
        black:
          "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1200",
        gray:
          "https://images.unsplash.com/photo-1523398002811-999ca8dec234?q=80&w=1200",
        green:
          "https://images.unsplash.com/photo-1506629905607-d9c36e0b7b5b?q=80&w=1200",
        blue:
          "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?q=80&w=1200",
      },
    },
    {
      id: 6,
      title: "9928 Tank Top",
      category: "Tank Top",
      price: 799,
      sizes,
      colors: {
        black:
          "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?q=80&w=1200",
        white:
          "https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=1200",
        orange:
          "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?q=80&w=1200",
        cyan:
          "https://images.unsplash.com/photo-1496747611176-843222e1e57c?q=80&w=1200",
      },
    },
    {
      id: 7,
      title: "7099 Socks",
      category: "Socks",
      price: 299,
      sizes,
      colors: {
        black:
          "https://images.unsplash.com/photo-1586350977771-b3b0abd50c82?q=80&w=1200",
        white:
          "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?q=80&w=1200",
        blue:
          "https://images.unsplash.com/photo-1600180758890-6b94519a8ba6?q=80&w=1200",
        red:
          "https://images.unsplash.com/photo-1582735689369-4fe89db7114c?q=80&w=1200",
      },
    },
    {
      id: 8,
      title: "7106 Socks",
      category: "Socks",
      price: 349,
      sizes,
      colors: {
        black:
          "https://images.unsplash.com/photo-1586350977771-b3b0abd50c82?q=80&w=1200",
        gray:
          "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?q=80&w=1200",
        navy:
          "https://images.unsplash.com/photo-1600180758890-6b94519a8ba6?q=80&w=1200",
        green:
          "https://images.unsplash.com/photo-1582735689369-4fe89db7114c?q=80&w=1200",
      },
    },
  ];

  const showPopupMessage = (message) => {
    setPopupMessage(message);

    setTimeout(() => {
      setPopupMessage("");
    }, 2000);
  };

  const toggleWishlist = (product) => {
    const exists = wishlistItems.find(
      (item) => item.id === product.id
    );

    if (exists) {
      removeFromWishlist(product.id);
      showPopupMessage("Removed From Wishlist");
    } else {
      addToWishlist(product);
      showPopupMessage("Added To Wishlist");
    }
  };

  return (
    <div className="min-h-screen bg-[#faf9f6]">
      {popupMessage && (
        <div className="fixed left-1/2 top-1/2 z-[9999] -translate-x-1/2 -translate-y-1/2 px-4">
          <div className="rounded-2xl border border-[#e4e1da] bg-white px-8 py-5 text-center text-sm font-semibold text-[#30362c] shadow-2xl">
            {popupMessage}
          </div>
        </div>
      )}

      <Navbar variant="page" />

      {/* Brand Hero */}
      <section className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 sm:pt-10">
        <div className="relative overflow-hidden rounded-2xl bg-[#30362c] px-6 py-12 sm:rounded-3xl sm:px-12 sm:py-16 lg:px-16 lg:py-20">
          <div className="absolute -right-20 -top-24 h-72 w-72 rounded-full border border-white/10" />
          <div className="absolute -right-8 -top-12 h-52 w-52 rounded-full border border-white/10" />

          <div className="relative z-10 max-w-3xl">
            <p className="text-[10px] font-semibold uppercase tracking-[0.35em] text-[#c8cbb8] sm:text-xs">
              Premium Brand Collection
            </p>

            <h1 className="mt-5 font-serif text-5xl leading-tight text-[#faf9f6] sm:text-6xl lg:text-8xl">
              Jockey
              <span className="block text-[#c8cbb8]">
                Collection
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-sm leading-7 text-[#deded4] sm:text-base">
              Discover everyday comfort and effortless style.
              Explore T-shirts, lowers, polo shirts, shorts,
              socks and more from the collection.
            </p>

            <a
              href="#jockey-products"
              className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#faf9f6] px-7 py-3.5 text-xs font-semibold uppercase tracking-wider text-[#30362c] transition hover:bg-[#e9ebdf]"
            >
              Shop Collection
              <FaShoppingBag />
            </a>
          </div>
        </div>
      </section>

      {/* Products */}
      <section
        id="jockey-products"
        className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16"
      >
        <div className="mb-8 flex flex-col justify-between gap-3 sm:mb-10 sm:flex-row sm:items-end">
          <div>
            <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.3em] text-[#a66b4f]">
              Comfort Meets Style
            </p>

            <h2 className="font-serif text-3xl text-[#30362c] sm:text-4xl">
              Shop the Collection
            </h2>
          </div>

          <p className="text-xs tracking-wide text-[#77766f]">
            {products.length} PRODUCTS
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              addToCart={addToCart}
              toggleWishlist={toggleWishlist}
              wishlistItems={wishlistItems}
              showPopupMessage={showPopupMessage}
            />
          ))}
        </div>
      </section>
    </div>
  );
}

function ProductCard({
  product,
  addToCart,
  toggleWishlist,
  wishlistItems,
  showPopupMessage,
}) {
  const colorKeys = Object.keys(product.colors);

  const [selectedColor, setSelectedColor] = useState(colorKeys[0]);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
  const [startIndex, setStartIndex] = useState(0);

  const visibleColors = colorKeys.slice(startIndex, startIndex + 3);

  const isWishlisted = wishlistItems.find(
    (item) => item.id === product.id
  );

  return (
    <article className="group overflow-hidden rounded-2xl border border-[#e4e1da] bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl sm:rounded-3xl">
      {/* Product Image */}
      <div className="relative overflow-hidden bg-[#f1efe9]">
        <img
          src={product.colors[selectedColor]}
          alt={product.title}
          className="h-[155px] w-full object-cover transition duration-700 group-hover:scale-105 sm:h-[300px] lg:h-[330px]"
        />

        <button
          type="button"
          onClick={() =>
            toggleWishlist({
              ...product,
              image: product.colors[selectedColor],
              name: product.title,
              selectedColor,
              selectedSize,
            })
          }
          aria-label="Toggle wishlist"
          className={`absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full shadow-sm transition sm:right-4 sm:top-4 sm:h-10 sm:w-10 ${
            isWishlisted
              ? "bg-[#a66b4f] text-white"
              : "bg-white text-[#5e6450] hover:bg-[#e9ebdf]"
          }`}
        >
          <FaHeart className="text-xs sm:text-sm" />
        </button>

        <span className="absolute bottom-2 left-2 rounded-full bg-white/90 px-3 py-1 text-[9px] font-semibold uppercase tracking-wider text-[#5e6450] sm:bottom-4 sm:left-4">
          {product.category}
        </span>
      </div>

      <div className="p-3 sm:p-5">
        {/* Product Information */}
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <h3 className="line-clamp-2 font-serif text-sm text-[#30362c] sm:text-lg">
              {product.title}
            </h3>

            <p className="mt-1 text-[10px] text-[#929087] sm:text-xs">
              Jockey Collection
            </p>
          </div>

          <p className="shrink-0 text-sm font-semibold text-[#30362c] sm:text-base">
            ₹{product.price.toLocaleString("en-IN")}
          </p>
        </div>

        {/* Colour Selection */}
        <div className="mt-5">
          <div className="mb-2 flex items-center justify-between">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-[#77766f] sm:text-xs">
              Colour
            </p>
            <span className="text-[10px] capitalize text-[#929087]">
              {selectedColor}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={startIndex === 0}
              onClick={() =>
                setStartIndex(Math.max(startIndex - 1, 0))
              }
              className="shrink-0 text-[#77766f] transition hover:text-[#30362c] disabled:opacity-30"
              aria-label="Previous colours"
            >
              <FaChevronLeft className="text-xs" />
            </button>

            <div className="flex flex-1 items-center justify-center gap-3">
              {visibleColors.map((color) => (
                <button
                  key={color}
                  type="button"
                  onClick={() => setSelectedColor(color)}
                  aria-label={`Select ${color} colour`}
                  className={`h-7 w-7 rounded-full border-2 transition sm:h-9 sm:w-9 ${
                    selectedColor === color
                      ? "border-[#5e6450] ring-2 ring-[#e9ebdf]"
                      : "border-[#e4e1da] hover:border-[#aeb39e]"
                  }`}
                  style={{ backgroundColor: color }}
                />
              ))}
            </div>

            <button
              type="button"
              disabled={startIndex >= colorKeys.length - 3}
              onClick={() =>
                setStartIndex(
                  Math.min(startIndex + 1, colorKeys.length - 3)
                )
              }
              className="shrink-0 text-[#77766f] transition hover:text-[#30362c] disabled:opacity-30"
              aria-label="Next colours"
            >
              <FaChevronRight className="text-xs" />
            </button>
          </div>
        </div>

        {/* Size Selection */}
        <div className="mt-5">
          <p className="mb-2 text-[10px] font-semibold uppercase tracking-wider text-[#77766f] sm:text-xs">
            Select Size
          </p>

          <div className="flex flex-wrap gap-1.5 sm:gap-2">
            {product.sizes.map((size) => (
              <button
                key={size}
                type="button"
                onClick={() => setSelectedSize(size)}
                className={`rounded-full border px-2.5 py-1 text-[10px] font-medium transition sm:px-3 sm:py-1.5 sm:text-xs ${
                  selectedSize === size
                    ? "border-[#30362c] bg-[#30362c] text-white"
                    : "border-[#e4e1da] bg-white text-[#5e6450] hover:border-[#5e6450]"
                }`}
              >
                {size}
              </button>
            ))}
          </div>
        </div>

        {/* Add to Cart */}
        <button
          type="button"
          onClick={() => {
            addToCart({
              ...product,
              image: product.colors[selectedColor],
              name: product.title,
              selectedColor,
              selectedSize,
            });

            showPopupMessage("Added To Cart");
          }}
          className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-[#30362c] py-2.5 text-[10px] font-semibold uppercase tracking-wider text-white transition hover:bg-[#5e6450] sm:py-3 sm:text-xs"
        >
          <FaShoppingBag />
          Add To Cart
        </button>
      </div>
    </article>
  );
}
