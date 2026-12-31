
import { useState, useEffect, useRef } from "react";
import { Link, useParams } from "react-router-dom";
import { useCart } from "../CartContext";
import { useWishlist } from "../WishlistContext";
import {
  FaHeart,
  FaChevronLeft,
  FaChevronRight,
} from "react-icons/fa";
import Navbar from "../components/Navbar";
import { API_URL } from "../utils/apiUrl";

export default function BrandProducts() {
  const { brandName } = useParams();

  const { addToCart } = useCart();

  const {
    wishlistItems,
    addToWishlist,
    removeFromWishlist,
  } = useWishlist();

  const [products, setProducts] = useState([]);
  const [brand, setBrand] = useState(null);
  const [loading, setLoading] = useState(true);

  const [popup, setPopup] = useState({
    show: false,
    text: "",
  });

  const rowRefs = useRef([]);

  // =====================================================
  // POPUP MESSAGE
  // =====================================================

  const showPopupMessage = (message) => {
    setPopup({
      show: true,
      text: message,
    });

    setTimeout(() => {
      setPopup({
        show: false,
        text: "",
      });
    }, 2000);
  };

  // =====================================================
  // PRODUCT IMAGE
  // =====================================================

  const getProductImage = (product) => {
    return (
      product.colors?.[0]?.images?.[0] ||
      product.images?.[0]?.url ||
      product.images?.[0] ||
      product.image ||
      "https://via.placeholder.com/500"
    );
  };

  // =====================================================
  // DEFAULT COLOR AND SIZE
  // =====================================================

  const getDefaultColor = (product) => {
    return product.colors?.[0] || null;
  };

  const getDefaultSize = (product) => {
    return product.colors?.[0]?.sizes?.[0] || null;
  };

  // =====================================================
  // PRODUCT PRICE
  // =====================================================

  const getProductPrice = (product) => {
    return Number(
      product.colors?.[0]?.sizes?.[0]?.price ||
        product.price ||
        0
    );
  };

  const getProductOriginalPrice = (product) => {
    return Number(
      product.colors?.[0]?.sizes?.[0]?.originalPrice ||
        product.originalPrice ||
        0
    );
  };

  // =====================================================
  // ADD TO CART
  // =====================================================

  const handleAddToCart = (product) => {
    const defaultColor = getDefaultColor(product);
    const defaultSize = getDefaultSize(product);

    if (!defaultColor || !defaultSize) {
      showPopupMessage("Size or color not available");
      return;
    }

    if (Number(defaultSize.stock) <= 0) {
      showPopupMessage("Product out of stock");
      return;
    }

    addToCart({
      ...product,
      title: product.name,
      image: getProductImage(product),
      selectedSize: defaultSize.size || "Default",
      selectedColor: defaultColor.colorName || "Default",
      price:
        Number(defaultSize.price) > 0
          ? defaultSize.price
          : product.price,
      originalPrice:
        Number(defaultSize.originalPrice) > 0
          ? defaultSize.originalPrice
          : product.originalPrice,
      quantity: 1,
    });

    showPopupMessage("Added to Cart");
  };

  // =====================================================
  // WISHLIST
  // =====================================================

  const toggleWishlist = (product) => {
    const exists = wishlistItems.find(
      (item) => item._id === product._id
    );

    const defaultSize = getDefaultSize(product);

    if (exists) {
      removeFromWishlist(product._id);
      showPopupMessage("Removed from Wishlist");
    } else {
      addToWishlist({
        ...product,
        title: product.name,
        image: getProductImage(product),
        price:
          Number(defaultSize?.price) > 0
            ? defaultSize.price
            : product.price,
        originalPrice:
          Number(defaultSize?.originalPrice) > 0
            ? defaultSize.originalPrice
            : product.originalPrice,
      });

      showPopupMessage("Added to Wishlist");
    }
  };

  // =====================================================
  // FETCH ALL PRODUCTS OF THE BRAND
  // Maximum 1000 products, requested in pages of 50.
  // =====================================================

  const fetchBrandProducts = async () => {
    try {
      setLoading(true);

      let allProducts = [];
      let page = 1;

      const maxProducts = 1000;
      const productsPerPage = 50;

      let hasNextPage = true;

      while (
        hasNextPage &&
        allProducts.length < maxProducts
      ) {
        const productRes = await fetch(
          `${API_URL}/products?brand=${encodeURIComponent(
            brandName
          )}&view=quick&page=${page}&limit=${productsPerPage}`
        );

        if (!productRes.ok) {
          throw new Error("Failed to fetch brand products");
        }

        const productData = await productRes.json();

        const pageProducts = productData.products || [];

        if (pageProducts.length === 0) {
          break;
        }

        allProducts = [
          ...allProducts,
          ...pageProducts,
        ];

        if (
          productData.pagination &&
          typeof productData.pagination.hasNextPage !==
            "undefined"
        ) {
          hasNextPage =
            productData.pagination.hasNextPage;
        } else {
          hasNextPage =
            pageProducts.length === productsPerPage;
        }

        page++;
      }

      setProducts(allProducts.slice(0, maxProducts));

      // FETCH BRAND INFORMATION

      const brandRes = await fetch(`${API_URL}/brands`);

      if (brandRes.ok) {
        const brandData = await brandRes.json();

        const selectedBrand = brandData.brands?.find(
          (item) =>
            item.name.toLowerCase() === brandName.toLowerCase()
        );

        setBrand(selectedBrand || null);
      }
    } catch (error) {
      console.log("Brand Products Error:", error);
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  // =====================================================
  // LOAD BRAND PRODUCTS
  // =====================================================

  useEffect(() => {
    fetchBrandProducts();
    rowRefs.current = [];
  }, [brandName]);

  // =====================================================
  // DIVIDE PRODUCTS INTO GROUPS OF 15
  // =====================================================

  const productRows = [];

  for (let i = 0; i < products.length; i += 15) {
    productRows.push(products.slice(i, i + 15));
  }

  // =====================================================
  // SLIDE ROW LEFT
  // =====================================================

  const scrollRowLeft = (rowIndex) => {
    const row = rowRefs.current[rowIndex];

    if (row) {
      row.scrollBy({
        left: -row.clientWidth,
        behavior: "smooth",
      });
    }
  };

  // =====================================================
  // SLIDE ROW RIGHT
  // =====================================================

  const scrollRowRight = (rowIndex) => {
    const row = rowRefs.current[rowIndex];

    if (row) {
      row.scrollBy({
        left: row.clientWidth,
        behavior: "smooth",
      });
    }
  };

  // =====================================================
  // UI
  // =====================================================

  return (
    <div className="min-h-screen bg-[#faf9f6] text-[#30362c]">

      {/* =================================================
          POPUP MESSAGE
      ================================================= */}

      {popup.show && (
        <div className="fixed inset-0 flex items-center justify-center z-[5000] pointer-events-none px-4">
          <div className="bg-[#30362c] text-white px-8 py-5 rounded-2xl shadow-2xl border border-white/10 animate-bounce">
            <h2 className="text-base sm:text-lg font-semibold tracking-wide">
              {popup.text}
            </h2>
          </div>
        </div>
      )}

      {/* =================================================
          NAVBAR
      ================================================= */}

      <Navbar variant="page" />

      {/* =================================================
          BRAND BANNER
      ================================================= */}

      <section className="relative h-[340px] sm:h-[420px] overflow-hidden bg-[#30362c]">

        {brand?.bannerImage || brand?.brandImage ? (
          <img
            src={brand.bannerImage || brand.brandImage}
            alt={brand?.name || brandName}
            className="absolute inset-0 w-full h-full object-cover"
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-[#30362c] via-[#4c5341] to-[#777b67]" />
        )}

        {/* DARK OVERLAY */}

        <div className="absolute inset-0 bg-[#20251e]/55" />

        {/* BRAND CONTENT */}

        <div className="relative z-10 h-full max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 flex flex-col justify-center">

          <p className="text-[#e0c1a9] text-xs sm:text-sm uppercase tracking-[0.3em] font-medium">
            Discover the Collection
          </p>

          <h1
            className="text-5xl sm:text-6xl md:text-7xl font-normal font-serif mt-5 tracking-tight"
            style={{
              color: brand?.nameColor || "#ffffff",
            }}
          >
            {brand?.name || brandName}
          </h1>

          <p className="text-white/80 mt-5 max-w-xl text-sm sm:text-base leading-7">
            {brand?.tagline ||
              `Explore the latest collection and discover all products from ${brandName}.`}
          </p>

          <div className="w-16 h-[2px] bg-[#c18a6e] mt-7" />

        </div>
      </section>

      {/* =================================================
          PRODUCTS SECTION
      ================================================= */}

      <section className="max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12 py-12 sm:py-16">

        {/* =================================================
            COLLECTION HEADING
        ================================================= */}

        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-5 mb-10">

          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-[#a66b4f] font-semibold mb-3">
              The Collection
            </p>

            <h2 className="text-3xl sm:text-4xl font-normal font-serif">
              {brand?.name || brandName} Products
            </h2>

            <p className="text-[#77766f] mt-3 text-sm">
              Explore the complete collection from this brand.
            </p>

            {!loading && (
              <p className="text-xs text-[#929087] mt-2">
                {products.length} products available
              </p>
            )}
          </div>

          <Link
            to="/brands"
            className="inline-flex items-center justify-center border border-[#30362c] text-[#30362c] px-6 py-3 rounded-full text-sm font-semibold hover:bg-[#30362c] hover:text-white transition-all duration-300"
          >
            Back to Brands
          </Link>

        </div>

        {/* =================================================
            LOADING
        ================================================= */}

        {loading ? (
          <div className="flex flex-col items-center justify-center py-24">

            <div className="w-10 h-10 border-4 border-[#e4e1da] border-t-[#5e6450] rounded-full animate-spin" />

            <p className="text-sm text-[#77766f] mt-5">
              Loading all products...
            </p>

          </div>
        ) : products.length === 0 ? (

          /* =================================================
              NO PRODUCTS
          ================================================= */

          <div className="bg-white border border-[#e4e1da] rounded-2xl p-10 sm:p-16 text-center">

            <h3 className="text-3xl font-serif">
              No Products Found
            </h3>

            <p className="text-[#77766f] mt-4 text-sm">
              Add products with brand name "{brandName}" from the admin panel.
            </p>

            <Link
              to="/brands"
              className="inline-block mt-7 bg-[#30362c] text-white px-7 py-3 rounded-full text-sm font-semibold hover:bg-[#5e6450] transition-colors"
            >
              Explore Other Brands
            </Link>

          </div>

        ) : (

          /* =================================================
              MULTIPLE PRODUCT ROWS
          ================================================= */

          <div className="space-y-12">

            {productRows.map((rowProducts, rowIndex) => (

              <div
                key={rowIndex}
                className="relative group/row"
              >

                {/* LEFT ARROW */}

                {rowProducts.length > 4 && (
                  <button
                    type="button"
                    onClick={() => scrollRowLeft(rowIndex)}
                    aria-label="Scroll products left"
                    className="absolute left-1 sm:left-3 top-1/2 -translate-y-1/2 z-30 bg-white border border-[#e4e1da] w-10 h-10 sm:w-12 sm:h-12 rounded-full shadow-lg flex items-center justify-center text-[#30362c] hover:bg-[#30362c] hover:text-white transition-all duration-300"
                  >
                    <FaChevronLeft />
                  </button>
                )}

                {/* PRODUCT ROW */}

                <div
                  ref={(element) => {
                    rowRefs.current[rowIndex] = element;
                  }}
                  className="flex gap-4 sm:gap-5 overflow-x-auto scroll-smooth px-1 sm:px-2 pb-5"
                  style={{
                    scrollbarWidth: "none",
                    msOverflowStyle: "none",
                  }}
                >

                  {rowProducts.map((product) => {

                    const isWishlisted = wishlistItems.find(
                      (item) => item._id === product._id
                    );

                    const price = getProductPrice(product);

                    const originalPrice =
                      getProductOriginalPrice(product);

                    return (
                      <div
                        key={product._id}
                        className="flex-none w-[72%] xs:w-[48%] sm:w-[34%] lg:w-[24%] xl:w-[22%] max-w-[300px] bg-white border border-[#e9e6df] rounded-2xl overflow-hidden hover:shadow-lg transition-all duration-500 group"
                      >

                        {/* PRODUCT IMAGE */}

                        <div className="relative overflow-hidden bg-[#f1efe9]">

                          <Link to={`/product/${product._id}`}>
                            <img
                              src={getProductImage(product)}
                              loading="lazy" decoding="async"
                              alt={product.name}
                              className="w-full h-[240px] sm:h-[280px] object-cover group-hover:scale-105 transition-transform duration-700"
                            />
                          </Link>

                          {/* WISHLIST BUTTON */}

                          <button
                            type="button"
                            onClick={() => toggleWishlist(product)}
                            aria-label={
                              isWishlisted
                                ? "Remove from wishlist"
                                : "Add to wishlist"
                            }
                            className={`absolute top-3 right-3 w-10 h-10 rounded-full flex items-center justify-center shadow-md transition-all duration-300 ${
                              isWishlisted
                                ? "bg-[#a66b4f] text-white"
                                : "bg-white text-[#55574d] hover:bg-[#30362c] hover:text-white"
                            }`}
                          >
                            <FaHeart />
                          </button>

                        </div>

                        {/* PRODUCT DETAILS */}

                        <div className="p-4 sm:p-5">

                          <Link to={`/product/${product._id}`}>
                            <h3 className="text-base font-semibold text-[#30362c] line-clamp-1 hover:text-[#a66b4f] transition-colors">
                              {product.name}
                            </h3>
                          </Link>

                          <p className="text-xs text-[#89877e] mt-1 line-clamp-1">
                            {product.brand || brandName}
                          </p>

                          {/* PRODUCT PRICE */}

                          <div className="flex flex-wrap items-center gap-2 mt-4">

                            <span className="text-lg font-semibold text-[#30362c]">
                              ₹{price}
                            </span>

                            {originalPrice > 0 && (
                              <span className="text-xs text-[#99968e] line-through">
                                ₹{originalPrice}
                              </span>
                            )}

                          </div>

                          {/* ADD TO CART BUTTON */}

                          <button
                            type="button"
                            onClick={() => handleAddToCart(product)}
                            className="mt-5 w-full bg-[#30362c] text-white py-3 rounded-full text-xs sm:text-sm font-semibold tracking-wide hover:bg-[#5e6450] transition-all duration-300"
                          >
                            Add to Cart
                          </button>

                        </div>
                      </div>
                    );
                  })}

                </div>

                {/* RIGHT ARROW */}

                {rowProducts.length > 4 && (
                  <button
                    type="button"
                    onClick={() => scrollRowRight(rowIndex)}
                    aria-label="Scroll products right"
                    className="absolute right-1 sm:right-3 top-1/2 -translate-y-1/2 z-30 bg-white border border-[#e4e1da] w-10 h-10 sm:w-12 sm:h-12 rounded-full shadow-lg flex items-center justify-center text-[#30362c] hover:bg-[#30362c] hover:text-white transition-all duration-300"
                  >
                    <FaChevronRight />
                  </button>
                )}

              </div>
            ))}

          </div>
        )}

      </section>
    </div>
  );
}
