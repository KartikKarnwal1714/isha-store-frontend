
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useCart } from "../CartContext";
import { useWishlist } from "../WishlistContext";
import ReviewSection from "../components/ReviewSection";
import Navbar from "../components/Navbar";

import {
  FaArrowLeft,
  FaArrowRight,
  FaHeart,
} from "react-icons/fa";

import { API_URL } from "../utils/apiUrl";

// COLOUR-WISE STOCK HELPERS
const getColorStock = (color) =>
  (color?.sizes || []).reduce(
    (sum, size) => sum + Math.max(Number(size?.stock || 0), 0),
    0
  );

const getColorThreshold = (color) => {
  const parsed = Number(color?.lowStockThreshold);

  return color?.lowStockThreshold !== undefined &&
    color?.lowStockThreshold !== null &&
    Number.isFinite(parsed) &&
    parsed >= 0
    ? parsed
    : 5;
};

const getFirstInStockSizeIndex = (color) => {
  const index = (color?.sizes || []).findIndex(
    (size) => Number(size?.stock) > 0
  );

  return index >= 0 ? index : 0;
};

export default function ProductDetails() {
  const { id } = useParams();

  const { addToCart } = useCart();

  const {
    wishlistItems,
    addToWishlist,
    removeFromWishlist,
  } = useWishlist();

  const [product, setProduct] = useState(null);
  const [similarProducts, setSimilarProducts] = useState([]);
  const [frequentlyBoughtProducts, setFrequentlyBoughtProducts] = useState([]);
  const [frequentlyBoughtLoading, setFrequentlyBoughtLoading] = useState(true);
  const [loading, setLoading] = useState(true);

  const [selectedColorIndex, setSelectedColorIndex] = useState(0);
  const [selectedSizeIndex, setSelectedSizeIndex] = useState(0);
  const [selectedImage, setSelectedImage] = useState("");
  const [colorStartIndex, setColorStartIndex] = useState(0);

  const [popup, setPopup] = useState({
    show: false,
    text: "",
  });

  const showPopupMessage = (message) => {
    setPopup({ show: true, text: message });

    setTimeout(() => {
      setPopup({ show: false, text: "" });
    }, 2000);
  };

  const getImage = (item) => {
    return (
      item?.colors?.[0]?.images?.[0] ||
      item?.images?.[0]?.url ||
      item?.images?.[0] ||
      item?.image ||
      "https://via.placeholder.com/500"
    );
  };

  const getPrice = (item) => {
    return Number(
      item?.colors?.[0]?.sizes?.[0]?.price || item?.price || 0
    );
  };

  const getOriginalPrice = (item) => {
    return Number(
      item?.colors?.[0]?.sizes?.[0]?.originalPrice ||
        item?.originalPrice ||
        0
    );
  };

  // FETCH PRODUCT AND RECOMMENDATIONS
  const fetchProduct = async () => {
    try {
      setLoading(true);
      setFrequentlyBoughtLoading(true);

      const productRes = await fetch(`${API_URL}/products/${id}`);
      const productData = await productRes.json();

      if (productData.success) {
        const foundProduct = productData.product;

        setProduct(foundProduct);

        const firstAvailableColorIndex = Math.max(
          (foundProduct.colors || []).findIndex(
            (color) => getColorStock(color) > 0
          ),
          0
        );

        const defaultColor =
          foundProduct.colors?.[firstAvailableColorIndex];

        setSelectedColorIndex(firstAvailableColorIndex);

        setSelectedSizeIndex(
          getFirstInStockSizeIndex(defaultColor)
        );

        setColorStartIndex(
          firstAvailableColorIndex >= 4
            ? firstAvailableColorIndex - 3
            : 0
        );

        const firstImage =
          defaultColor?.images?.[0] ||
          foundProduct.images?.[0]?.url ||
          foundProduct.images?.[0] ||
          foundProduct.image ||
          "";

        setSelectedImage(firstImage);

        const customer = JSON.parse(
          localStorage.getItem("customer") || "null"
        );

        fetch(
          `${API_URL}/products/${foundProduct._id}/view`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              userId: customer?._id || null,
            }),
          }
        ).catch((viewError) => {
          console.log("Product view tracking error:", viewError);
        });

        const recommendationRes = await fetch(
          `${API_URL}/products/${foundProduct._id}/recommendations?limit=8`
        );

        const recommendationData = await recommendationRes.json();

        if (recommendationData.success) {
          setSimilarProducts(
            Array.isArray(recommendationData.recommendations)
              ? recommendationData.recommendations
              : []
          );
        } else {
          setSimilarProducts([]);
        }

        try {
          setFrequentlyBoughtLoading(true);

          const frequentlyBoughtRes = await fetch(
            `${API_URL}/products/${foundProduct._id}/frequently-bought?limit=8`
          );

          const frequentlyBoughtData =
            await frequentlyBoughtRes.json();

          if (frequentlyBoughtData.success) {
            setFrequentlyBoughtProducts(
              Array.isArray(frequentlyBoughtData.products)
                ? frequentlyBoughtData.products
                : []
            );
          } else {
            setFrequentlyBoughtProducts([]);
          }
        } catch (frequentlyBoughtError) {
          console.log(
            "Frequently bought error:",
            frequentlyBoughtError
          );

          setFrequentlyBoughtProducts([]);
        } finally {
          setFrequentlyBoughtLoading(false);
        }
      }
    } catch (error) {
      console.log("Product detail error:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const selectedColor = product?.colors?.[selectedColorIndex];
  const selectedSize = selectedColor?.sizes?.[selectedSizeIndex];

  const productImages =
    selectedColor?.images?.length > 0
      ? selectedColor.images
      : product?.images?.map((img) => img.url || img) || [
          product?.image,
        ];

  const sellingPrice = Number(
    selectedSize?.price > 0
      ? selectedSize.price
      : product?.price || 0
  );

  const originalPrice = Number(
    selectedSize?.originalPrice > 0
      ? selectedSize.originalPrice
      : product?.originalPrice ||
        product?.mrp ||
        product?.MRP ||
        0
  );

  const discount =
    originalPrice > sellingPrice
      ? Math.round(
          ((originalPrice - sellingPrice) / originalPrice) * 100
        )
      : 0;

  const descriptionPoints =
    product?.description
      ?.split(".")
      .map((point) => point.trim())
      .filter(Boolean) || [];

  const isWishlisted = product
    ? wishlistItems.find((item) => item._id === product._id)
    : false;

  // COLOUR DISPLAY
  const getColorValue = (color) => {
    const name = color?.colorName?.toLowerCase()?.trim();

    const colorMap = {
      black: "#000000",
      white: "#ffffff",
      red: "#ff0000",
      blue: "#0000ff",
      green: "#008000",
      yellow: "#ffff00",
      pink: "#ffc0cb",
      purple: "#800080",
      grey: "#808080",
      gray: "#808080",
      orange: "#ffa500",
      brown: "#8b4513",
      navy: "#000080",
      cream: "#fffdd0",
      maroon: "#800000",
      beige: "#f5f5dc",
    };

    return color?.colorCode || colorMap[name] || name || "#000000";
  };

  const visibleColors = product?.colors?.slice(
    colorStartIndex,
    colorStartIndex + 4
  );

  const handlePrevColors = () => {
    if (colorStartIndex > 0) {
      setColorStartIndex(colorStartIndex - 1);
    }
  };

  const handleNextColors = () => {
    if (product?.colors && colorStartIndex + 4 < product.colors.length) {
      setColorStartIndex(colorStartIndex + 1);
    }
  };

  const handleColorSelect = (actualIndex) => {
    if (getColorStock(product.colors?.[actualIndex]) <= 0) {
      showPopupMessage(
        `${product.colors?.[actualIndex]?.colorName || "This colour"} is out of stock ❌`
      );
      return;
    }

    setSelectedColorIndex(actualIndex);

    setSelectedSizeIndex(
      getFirstInStockSizeIndex(product.colors?.[actualIndex])
    );

    const image =
      product.colors?.[actualIndex]?.images?.[0] ||
      product.images?.[0]?.url ||
      product.images?.[0] ||
      product.image ||
      "";

    setSelectedImage(image);
  };

  // ADD TO CART
  const handleAddToCart = () => {
    if (!product) return;

    if (!selectedColor) {
      showPopupMessage("Please select color ❌");
      return;
    }

    if (getColorStock(selectedColor) <= 0) {
      showPopupMessage(`${selectedColor.colorName} is out of stock ❌`);
      return;
    }

    if (!selectedSize) {
      showPopupMessage("Please select size ❌");
      return;
    }

    if (Number(selectedSize.stock) <= 0) {
      showPopupMessage("Selected size is out of stock ❌");
      return;
    }

    addToCart({
      ...product,
      title: product.name,
      image: selectedImage,
      price: sellingPrice,
      originalPrice: originalPrice,
      selectedColor: selectedColor.colorName,
      selectedSize: selectedSize.size,
      quantity: 1,
    });

    showPopupMessage("Added To Cart 🛒");
  };

  // WISHLIST
  const toggleWishlist = () => {
    if (!product) return;

    if (isWishlisted) {
      removeFromWishlist(product._id);
      showPopupMessage("Removed from Wishlist ❌");
    } else {
      addToWishlist({
        ...product,
        title: product.name,
        image: selectedImage,
        price: sellingPrice,
        originalPrice: originalPrice,
      });

      showPopupMessage("Added to Wishlist ❤️");
    }
  };

  // RECOMMENDATION PRODUCT CARD
  const RecommendationProductCard = ({ item }) => {
    const itemPrice = getPrice(item);
    const itemOriginalPrice = getOriginalPrice(item);

    return (
      <Link
        to={`/product/${item._id}`}
        className="group min-w-[155px] overflow-hidden bg-white sm:min-w-[240px]"
      >
        <div className="overflow-hidden bg-[#f1efe9]">
          <img
            src={getImage(item)}
            alt={item.name}
            className="aspect-[3/4] w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </div>

        <div className="pt-3">
          <p className="text-[9px] uppercase tracking-[1.5px] text-[#88877f]">
            {item.brand}
          </p>

          <h3 className="mt-1 line-clamp-2 text-xs font-medium leading-relaxed text-[#30362c] transition-colors group-hover:text-[#a66b4f] sm:text-sm">
            {item.name}
          </h3>

          <div className="mt-2 flex items-center gap-2">
            <p className="text-sm font-semibold text-[#30362c]">
              ₹{itemPrice}
            </p>

            {itemOriginalPrice > itemPrice && (
              <p className="text-[10px] text-[#99978e] line-through">
                ₹{itemOriginalPrice}
              </p>
            )}
          </div>

          <div className="mt-2 flex items-center gap-1 text-[10px] text-[#77766f]">
            <span className="text-[#a66b4f]">★</span>

            <span className="font-semibold text-[#30362c]">
              {Number(item.averageRating || 0).toFixed(1)}
            </span>

            <span>({item.totalReviews || 0})</span>
          </div>
        </div>
      </Link>
    );
  };

  // LOADING
  if (loading) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#faf9f6] text-[#30362c]">
        <div className="h-10 w-10 animate-spin rounded-full border-2 border-[#e4e1da] border-t-[#5e6450]" />

        <p className="mt-5 text-[10px] font-medium uppercase tracking-[3px]">
          Loading Product...
        </p>
      </div>
    );
  }

  // PRODUCT NOT FOUND
  if (!product) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#faf9f6] px-5 text-center text-[#30362c]">
        <h1 className="font-serif text-4xl">
          Product Not Found
        </h1>

        <Link
          to="/"
          className="mt-7 border border-[#30362c] px-7 py-3 text-[10px] uppercase tracking-[2px] transition hover:bg-[#30362c] hover:text-white"
        >
          Back to Home
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#faf9f6] text-[#30362c]">
      {popup.show && (
        <div className="fixed inset-0 z-[5000] flex items-center justify-center bg-[#30362c]/20 px-5">
          <div className="border border-[#e4e1da] bg-[#faf9f6] px-8 py-6 shadow-2xl sm:px-12">
            <p className="text-center font-serif text-xl text-[#30362c] sm:text-2xl">
              {popup.text}
            </p>
          </div>
        </div>
      )}

      <Navbar variant="page" />

      {/* BREADCRUMB */}
      <div className="mx-auto max-w-[1440px] px-4 pt-6 sm:px-8 sm:pt-8">
        <p className="text-[9px] uppercase tracking-[2px] text-[#88877f]">
          <Link to="/" className="transition hover:text-[#a66b4f]">
            Home
          </Link>
          <span className="mx-2">/</span>
          <span className="text-[#30362c]">
            {product.name}
          </span>
        </p>
      </div>

      {/* PRODUCT DETAILS */}
      <section className="mx-auto grid max-w-[1440px] grid-cols-1 gap-7 px-4 py-7 sm:px-8 sm:py-12 lg:grid-cols-2 lg:gap-14">
        {/* PRODUCT IMAGE GALLERY */}
        <div className="flex min-w-0 flex-col gap-3 sm:flex-row sm:items-start sm:gap-5">
          {/* THUMBNAILS */}
          <div className="order-2 flex gap-2 overflow-x-auto pb-2 sm:order-1 sm:max-h-[680px] sm:w-[90px] sm:shrink-0 sm:flex-col sm:overflow-x-hidden sm:overflow-y-auto sm:pb-0 sm:pr-2">
            {productImages?.map((img, index) => (
              <button
                key={index}
                type="button"
                onClick={() => setSelectedImage(img)}
                className={`shrink-0 overflow-hidden border transition sm:w-full ${
                  selectedImage === img
                    ? "border-[#5e6450]"
                    : "border-[#e4e1da] hover:border-[#a66b4f]"
                }`}
              >
                <img
                  src={img}
                  alt={`Product view ${index + 1}`}
                  className="h-[68px] w-[58px] object-cover sm:aspect-[3/4] sm:h-auto sm:w-full"
                />
              </button>
            ))}
          </div>

          {/* MAIN IMAGE */}
          <div className="order-1 min-w-0 flex-1 overflow-hidden bg-[#f1efe9] sm:order-2">
            <img
              src={selectedImage || "https://via.placeholder.com/500"}
              alt={product.name}
              className="aspect-[4/5] max-h-[780px] w-full object-cover"
            />
          </div>
        </div>

        {/* PRODUCT INFORMATION */}
        <div className="min-w-0 lg:sticky lg:top-28 lg:self-start">
          <div className="border-b border-[#e4e1da] pb-6 sm:pb-8">
            <p className="text-[10px] font-medium uppercase tracking-[3px] text-[#a66b4f]">
              {product.brand || "OGY STORE"}
            </p>

            <h1 className="mt-3 font-serif text-3xl font-normal leading-tight text-[#30362c] sm:text-4xl lg:text-5xl">
              {product.name}
            </h1>

            {/* PRICE */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <span className="text-2xl font-semibold text-[#30362c] sm:text-3xl">
                ₹{sellingPrice}
              </span>

              {originalPrice > sellingPrice && (
                <span className="text-sm text-[#99978e] line-through sm:text-base">
                  ₹{originalPrice}
                </span>
              )}

              {discount > 0 && (
                <span className="bg-[#f1e7df] px-3 py-1 text-[9px] font-semibold uppercase tracking-[1px] text-[#a66b4f]">
                  {discount}% OFF
                </span>
              )}
            </div>

            <p className="mt-3 text-[10px] tracking-wide text-[#88877f]">
              Inclusive of all taxes
            </p>
          </div>

          {/* COLOUR SELECTOR */}
          <div className="border-b border-[#e4e1da] py-6 sm:py-7">
            <div className="flex items-center justify-between">
              <h2 className="text-[11px] font-semibold uppercase tracking-[2px]">
                Select Colour
              </h2>

              <span className="text-xs text-[#77766f]">
                {selectedColor?.colorName || ""}
              </span>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handlePrevColors}
                disabled={colorStartIndex === 0}
                aria-label="Previous colours"
                className="flex h-8 w-8 items-center justify-center border border-[#dcd9d0] transition hover:bg-[#30362c] hover:text-white disabled:cursor-not-allowed disabled:opacity-30"
              >
                <FaArrowLeft size={11} />
              </button>

              <div className="flex flex-wrap gap-3">
                {visibleColors?.length > 0 ? (
                  visibleColors.map((color, index) => {
                    const actualIndex = colorStartIndex + index;
                    const colorOutOfStock = getColorStock(color) <= 0;

                    return (
                      <button
                        key={actualIndex}
                        type="button"
                        onClick={() => handleColorSelect(actualIndex)}
                        disabled={colorOutOfStock}
                        title={
                          colorOutOfStock
                            ? `${color.colorName} - Out of stock`
                            : color.colorName
                        }
                        aria-label={color.colorName}
                        className={`relative h-9 w-9 overflow-hidden rounded-full border-2 transition ${
                          selectedColorIndex === actualIndex
                            ? "border-[#5e6450] p-[3px]"
                            : "border-transparent hover:border-[#b5b1a6]"
                        } ${
                          colorOutOfStock
                            ? "cursor-not-allowed opacity-40"
                            : ""
                        }`}
                      >
                        <span
                          className="block h-full w-full rounded-full border border-black/10"
                          style={{
                            backgroundColor: getColorValue(color),
                          }}
                        />

                        {colorOutOfStock && (
                          <span className="absolute inset-0 flex items-center justify-center">
                            <span className="block h-px w-[140%] rotate-45 bg-red-600" />
                          </span>
                        )}
                      </button>
                    );
                  })
                ) : (
                  <p className="text-sm text-red-500">
                    No colour available
                  </p>
                )}
              </div>

              <button
                type="button"
                onClick={handleNextColors}
                disabled={
                  !product.colors ||
                  colorStartIndex + 4 >= product.colors.length
                }
                aria-label="Next colours"
                className="flex h-8 w-8 items-center justify-center border border-[#dcd9d0] transition hover:bg-[#30362c] hover:text-white disabled:cursor-not-allowed disabled:opacity-30"
              >
                <FaArrowRight size={11} />
              </button>
            </div>

            {selectedColor && (
              <p className="mt-4 text-[10px] tracking-wide text-[#77766f]">
                {selectedColor.colorName}

                {getColorStock(selectedColor) <= 0 ? (
                  <span className="ml-2 text-red-600">
                    Out of stock
                  </span>
                ) : getColorStock(selectedColor) <=
                  getColorThreshold(selectedColor) ? (
                  <span className="ml-2 text-[#a66b4f]">
                    Only {getColorStock(selectedColor)} left in this colour
                  </span>
                ) : (
                  <span className="ml-2 text-[#5e6450]">
                    In stock
                  </span>
                )}
              </p>
            )}
          </div>

          {/* SIZE SELECTOR */}
          <div className="border-b border-[#e4e1da] py-6 sm:py-7">
            <h2 className="text-[11px] font-semibold uppercase tracking-[2px]">
              Select Size
            </h2>

            <div className="mt-5 flex flex-wrap gap-2">
              {selectedColor?.sizes?.length > 0 ? (
                selectedColor.sizes.map((size, index) => (
                  <button
                    key={index}
                    type="button"
                    disabled={Number(size.stock) <= 0}
                    onClick={() => setSelectedSizeIndex(index)}
                    className={`flex h-11 min-w-12 items-center justify-center border px-3 text-xs font-medium transition ${
                      selectedSizeIndex === index
                        ? "border-[#30362c] bg-[#30362c] text-white"
                        : "border-[#dcd9d0] text-[#30362c] hover:border-[#5e6450]"
                    } ${
                      Number(size.stock) <= 0
                        ? "cursor-not-allowed opacity-30 line-through"
                        : ""
                    }`}
                  >
                    {size.size}
                  </button>
                ))
              ) : (
                <p className="text-sm text-red-500">
                  No size available
                </p>
              )}
            </div>
          </div>

          {/* CART AND WISHLIST - MOVED ABOVE DESCRIPTION */}
          <div className="border-b border-[#e4e1da] py-6 sm:py-7">
            <div className="flex gap-3">
              <button
                type="button"
                onClick={handleAddToCart}
                disabled={
                  !selectedColor ||
                  !selectedSize ||
                  Number(selectedSize?.stock) <= 0
                }
                className={`flex-1 py-4 text-[10px] font-semibold uppercase tracking-[2px] transition sm:py-5 ${
                  !selectedColor ||
                  !selectedSize ||
                  Number(selectedSize?.stock) <= 0
                    ? "cursor-not-allowed bg-[#d4d1c9] text-[#77766f]"
                    : "bg-[#30362c] text-white hover:bg-[#5e6450]"
                }`}
              >
                {!selectedColor || !selectedSize
                  ? "Unavailable"
                  : Number(selectedSize?.stock) <= 0
                  ? "Out of Stock"
                  : "Add to Cart"}
              </button>

              <button
                type="button"
                onClick={toggleWishlist}
                aria-label="Toggle wishlist"
                className={`flex w-14 shrink-0 items-center justify-center border transition sm:w-16 ${
                  isWishlisted
                    ? "border-[#a66b4f] bg-[#a66b4f] text-white"
                    : "border-[#dcd9d0] text-[#30362c] hover:border-[#a66b4f] hover:text-[#a66b4f]"
                }`}
              >
                <FaHeart />
              </button>
            </div>

            <p className="mt-5 text-center text-[9px] uppercase tracking-[1.5px] text-[#88877f]">
              Thoughtfully selected. Made to be worn.
            </p>
          </div>

          {/* DESCRIPTION - NOW BELOW CART BUTTONS */}
          <div className="py-6 sm:py-7">
            <h2 className="text-[11px] font-semibold uppercase tracking-[2px]">
              Product Description
            </h2>

            {descriptionPoints.length > 0 ? (
              <ul className="mt-4 space-y-3 text-xs leading-7 text-[#77766f] sm:text-sm">
                {descriptionPoints.map((point, index) => (
                  <li key={index} className="flex gap-3">
                    <span className="mt-3 h-1 w-1 shrink-0 rounded-full bg-[#a66b4f]" />
                    {point}
                  </li>
                ))}
              </ul>
            ) : (
              <ul className="mt-4 space-y-3 text-xs leading-7 text-[#77766f] sm:text-sm">
                <li>Premium quality product for daily use</li>
                <li>Comfortable fitting and stylish look</li>
                <li>Best choice for casual and regular wear</li>
                <li>Durable material with clean finishing</li>
              </ul>
            )}
          </div>
        </div>
      </section>

      {/* FREQUENTLY BOUGHT TOGETHER */}
      <section className="mx-auto max-w-[1440px] px-4 py-10 sm:px-8 sm:py-14">
        <div className="border-t border-[#e4e1da] pt-9 sm:pt-12">
          <div className="mb-7">
            <p className="text-[9px] font-medium uppercase tracking-[3px] text-[#a66b4f]">
              Purchased Together
            </p>

            <h2 className="mt-2 font-serif text-3xl font-normal text-[#30362c] sm:text-4xl">
              Customers Also Bought
            </h2>

            <p className="mt-2 text-xs text-[#88877f]">
              Products commonly purchased with this item.
            </p>
          </div>

          {frequentlyBoughtLoading ? (
            <div className="py-12 text-center">
              <div className="mx-auto h-9 w-9 animate-spin rounded-full border-2 border-[#e4e1da] border-t-[#5e6450]" />

              <p className="mt-4 text-[10px] uppercase tracking-[2px] text-[#77766f]">
                Loading recommendations...
              </p>
            </div>
          ) : frequentlyBoughtProducts.length === 0 ? (
            <p className="text-sm text-[#77766f]">
              No frequently bought products found.
            </p>
          ) : (
            <div className="flex gap-4 overflow-x-auto pb-5 sm:gap-6">
              {frequentlyBoughtProducts.map((item) => (
                <RecommendationProductCard
                  key={item._id}
                  item={item}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* SIMILAR PRODUCTS */}
      <section className="mx-auto max-w-[1440px] px-4 pb-12 sm:px-8 sm:pb-16">
        <div className="border-t border-[#e4e1da] pt-9 sm:pt-12">
          <p className="text-[9px] font-medium uppercase tracking-[3px] text-[#a66b4f]">
            Curated for You
          </p>

          <h2 className="mt-2 font-serif text-3xl font-normal text-[#30362c] sm:text-4xl">
            You May Also Like
          </h2>

          {similarProducts.length === 0 ? (
            <p className="mt-6 text-sm text-[#77766f]">
              No recommendations available for this product.
            </p>
          ) : (
            <div className="mt-7 flex gap-4 overflow-x-auto pb-5 sm:gap-6">
              {similarProducts.map((item) => (
                <RecommendationProductCard
                  key={item._id}
                  item={item}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CUSTOMER REVIEWS */}
      <div className="border-t border-[#e4e1da]">
        <ReviewSection productId={product._id} />
      </div>
    </div>
  );
}
