
import { FaHeart, FaTrash, FaShoppingBag, FaArrowRight } from "react-icons/fa";
import { Link } from "react-router-dom";

import { useWishlist } from "../WishlistContext";
import { useCart } from "../CartContext";
import Navbar from "../components/Navbar";

export default function Wishlist() {
  const { wishlistItems, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();

  const getWishlistPrice = (item) => {
    return Number(
      item.price ||
        item.colors?.[0]?.sizes?.[0]?.price ||
        0
    );
  };

  const getWishlistOriginalPrice = (item) => {
    return Number(
      item.originalPrice ||
        item.colors?.[0]?.sizes?.[0]?.originalPrice ||
        0
    );
  };

  const getWishlistImage = (item) => {
    return (
      item.images?.[0]?.url ||
      item.images?.[0] ||
      item.image ||
      "https://via.placeholder.com/500x500?text=No+Image"
    );
  };

  const handleAddToCart = (item) => {
    const defaultColor = item.colors?.[0] || null;
    const defaultSize = item.colors?.[0]?.sizes?.[0] || null;

    addToCart({
      ...item,
      title: item.title || item.name,
      image: item.images?.[0] || item.image,
      price:
        Number(defaultSize?.price) > 0
          ? defaultSize.price
          : item.price,
      originalPrice:
        Number(defaultSize?.originalPrice) > 0
          ? defaultSize.originalPrice
          : item.originalPrice,
      selectedColor:
        item.selectedColor ||
        defaultColor?.colorName ||
        "Default",
      selectedSize:
        item.selectedSize ||
        defaultSize?.size ||
        "Default",
      quantity: 1,
    });
  };

  return (
    <div className="min-h-screen bg-[#faf9f6]">
      <Navbar variant="page" />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">

        {/* Page Heading */}
        <section className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-10 sm:mb-12">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-[#8a897f] mb-3">
              Your Personal Collection
            </p>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-normal font-serif text-[#30362c]">
              My Wishlist
            </h1>

            <p className="text-sm sm:text-base text-[#77766f] mt-4">
              A collection of things you love, saved for later.
            </p>
          </div>

          <Link
            to="/"
            className="inline-flex items-center justify-center gap-3 bg-[#30362c] text-white px-7 py-3.5 rounded-full text-xs uppercase tracking-wider font-semibold hover:bg-[#5e6450] transition"
          >
            Continue Shopping
            <FaArrowRight />
          </Link>
        </section>

        {/* Empty Wishlist */}
        {wishlistItems.length === 0 ? (
          <div className="bg-white border border-[#e4e1da] rounded-2xl px-5 py-16 sm:py-20 text-center">
            <div className="w-24 h-24 mx-auto rounded-full bg-[#f1efe9] flex items-center justify-center">
              <FaHeart className="text-4xl text-[#a66b4f]" />
            </div>

            <p className="text-xs uppercase tracking-[0.2em] text-[#8a897f] mt-7">
              Your Collection
            </p>

            <h2 className="text-3xl sm:text-4xl font-serif text-[#30362c] mt-3">
              Your Wishlist is Empty
            </h2>

            <p className="text-sm text-[#77766f] mt-4 max-w-md mx-auto leading-6">
              You haven't saved any favourites yet. Explore our collection
              and save the pieces you love.
            </p>

            <Link
              to="/"
              className="inline-flex items-center gap-2 mt-8 bg-[#30362c] text-white px-8 py-3.5 rounded-full text-xs uppercase tracking-wider font-semibold hover:bg-[#5e6450] transition"
            >
              <FaShoppingBag />
              Explore Products
            </Link>
          </div>
        ) : (
          <>
            {/* Wishlist Count */}
            <div className="flex items-center justify-between border-b border-[#e4e1da] pb-5 mb-7">
              <div>
                <h2 className="text-2xl font-serif text-[#30362c]">
                  Saved Favourites
                </h2>

                <p className="text-xs text-[#8a897f] mt-1">
                  Your selected products
                </p>
              </div>

              <p className="text-sm text-[#77766f]">
                <span className="font-semibold text-[#30362c]">
                  {wishlistItems.length}
                </span>{" "}
                {wishlistItems.length === 1 ? "Item" : "Items"}
              </p>
            </div>

            {/* Product Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-6 pb-12">
              {wishlistItems.map((item) => (
                <div
                  key={item._id || item.id}
                  className="group bg-white border border-[#e4e1da] rounded-xl sm:rounded-2xl overflow-hidden hover:shadow-lg hover:-translate-y-1 transition duration-300"
                >
                  {/* Product Image */}
                  <div className="relative overflow-hidden bg-[#f1efe9]">
                    <Link to={`/product/${item._id || item.id}`}>
                      <img
                        src={getWishlistImage(item)}
                        alt={item.title || item.name || "Product"}
                        className="w-full h-[155px] sm:h-[250px] lg:h-[280px] object-cover group-hover:scale-105 transition duration-500"
                        onError={(event) => {
                          event.currentTarget.src =
                            "https://via.placeholder.com/500x500?text=No+Image";
                        }}
                      />
                    </Link>

                    {/* Wishlist Heart */}
                    <div className="absolute top-2.5 left-2.5 sm:top-4 sm:left-4 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white/95 flex items-center justify-center shadow-sm">
                      <FaHeart className="text-[#a66b4f] text-sm" />
                    </div>

                    {/* Remove Icon */}
                    <button
                      type="button"
                      onClick={() =>
                        removeFromWishlist(item._id || item.id)
                      }
                      aria-label="Remove from wishlist"
                      className="absolute top-2.5 right-2.5 sm:top-4 sm:right-4 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white/95 text-[#77766f] flex items-center justify-center shadow-sm hover:bg-[#a66b4f] hover:text-white transition"
                    >
                      <FaTrash className="text-xs sm:text-sm" />
                    </button>
                  </div>

                  {/* Product Information */}
                  <div className="p-3 sm:p-5">
                    <p className="text-[10px] sm:text-xs uppercase tracking-wider text-[#8a897f] truncate">
                      {item.brand || item.category || "OGY Collection"}
                    </p>

                    <Link to={`/product/${item._id || item.id}`}>
                      <h3 className="font-semibold text-sm sm:text-base text-[#30362c] mt-2 line-clamp-2 hover:text-[#5e6450] transition min-h-[40px]">
                        {item.title || item.name}
                      </h3>
                    </Link>

                    {item.selectedSize && (
                      <p className="text-[10px] sm:text-xs text-[#8a897f] mt-2">
                        Size: {item.selectedSize}
                      </p>
                    )}

                    {item.selectedColor && (
                      <p className="text-[10px] sm:text-xs text-[#8a897f] mt-1 truncate">
                        Colour: {item.selectedColor}
                      </p>
                    )}

                    {/* Price */}
                    <div className="flex flex-wrap items-center gap-2 mt-3">
                      <span className="text-base sm:text-xl font-semibold text-[#30362c]">
                        ₹{getWishlistPrice(item)}
                      </span>

                      {getWishlistOriginalPrice(item) > 0 &&
                        getWishlistOriginalPrice(item) >
                          getWishlistPrice(item) && (
                          <span className="text-[10px] sm:text-sm text-[#99978e] line-through">
                            ₹{getWishlistOriginalPrice(item)}
                          </span>
                        )}
                    </div>

                    {/* Actions */}
                    <div className="flex flex-col gap-2 mt-4">
                      <button
                        type="button"
                        onClick={() => handleAddToCart(item)}
                        className="w-full bg-[#30362c] text-white text-[10px] sm:text-xs uppercase tracking-wider font-semibold py-3 rounded-full hover:bg-[#5e6450] transition"
                      >
                        Add To Cart
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          removeFromWishlist(item._id || item.id)
                        }
                        className="w-full border border-[#e4e1da] text-[#77766f] text-[10px] sm:text-xs uppercase tracking-wider font-semibold py-3 rounded-full hover:border-[#a66b4f] hover:text-[#a66b4f] transition"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </main>
    </div>
  );
}
