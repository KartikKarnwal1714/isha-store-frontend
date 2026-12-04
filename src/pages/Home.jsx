import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../CartContext";
import { useWishlist } from "../WishlistContext";
import axios from "axios";
import Navbar from "../components/Navbar";
import { API_URL } from "../utils/apiUrl";

import {
  FaHeart,
  FaMapMarkerAlt,
  FaTimes,
} from "react-icons/fa";

// Route each homepage category to its real category/product listing page.
// Categories that are not tied to a single department use the store search page.
const getCategoryDestination = (title) => {
  const clothingSubcategories = {
    "T-Shirts": "/men/products/T-Shirts",
    "Lowers": "/men/products/Lowers",
    "Swimming Costumes": "/men/products/Swimming%20Costumes",
    "Jeans": "/men/products/Jeans",
    "Cargo Pants": "/men/products/Cargo%20Pants",
    "Gym Fit": "/men/products/Gym%20Lowers",
    "Caps": "/men/products/Caps",
    "Towels": "/men/products/Towels",
    "Bottles": "/men/products/Bottles",
  };

  const cosmeticsSubcategories = {
    "Shampoo": "/cosmetics/products/women/Shampoo",
    "Face Cream": "/cosmetics/products/women/Face%20Cream",
    "Perfumes": "/cosmetics/products/women/Perfumes",
    "Body Wash": "/cosmetics/products/women/Body%20Wash",
    "Makeup": "/cosmetics/products/women/Makeup",
  };

  return clothingSubcategories[title] || cosmeticsSubcategories[title] || `/search?search=${encodeURIComponent(title)}`;
};

const getProductImage = (product) => {
  return (
    product.colors?.[0]?.images?.[0] ||
    product.images?.[0]?.url ||
    product.images?.[0] ||
    product.image ||
    "https://via.placeholder.com/500"
  );
};

const getProductPrice = (product) => {
  return Number(
    product.minimumPrice ||
      product.colors?.[0]?.sizes?.[0]?.price ||
      product.price ||
      0
  );
};

const getProductOriginalPrice = (product) => {
  return Number(
    product.minimumOriginalPrice ||
      product.colors?.[0]?.sizes?.[0]?.originalPrice ||
      product.originalPrice ||
      0
  );
};

const ProductSlider = ({
  id,
  products,
  wishlistItems,
  onToggleWishlist,
  onAddToCart,
}) => {
  return (
    <div className="relative">
      <button
        type="button"
        aria-label="Scroll products left"
        onClick={() => {
          document.getElementById(id)?.scrollBy({
            left: -500,
            behavior: "smooth",
          });
        }}
        className="hidden sm:flex absolute left-2 top-1/2 -translate-y-1/2 z-20 bg-[#faf9f6] border border-[#e4e1da] text-[#30362c] shadow-md hover:bg-[#30362c] hover:text-white transition w-11 h-11 rounded-full items-center justify-center"
      >
        ❮
      </button>

      <button
        type="button"
        aria-label="Scroll products right"
        onClick={() => {
          document.getElementById(id)?.scrollBy({
            left: 500,
            behavior: "smooth",
          });
        }}
        className="hidden sm:flex absolute right-2 top-1/2 -translate-y-1/2 z-20 bg-[#faf9f6] border border-[#e4e1da] text-[#30362c] shadow-md hover:bg-[#30362c] hover:text-white transition w-11 h-11 rounded-full items-center justify-center"
      >
        ❯
      </button>

      <div
        id={id}
        className="flex gap-3 sm:gap-5 overflow-x-auto scroll-smooth scrollbar-hide pb-5"
      >
        {products.map((product, index) => (
          <div
            key={product._id || index}
            className="min-w-[46%] max-w-[46%] sm:min-w-[30%] sm:max-w-[30%] lg:min-w-[22%] lg:max-w-[22%] flex-shrink-0 group"
          >
            <div className="h-full bg-white border border-[#e8e5de] overflow-hidden transition duration-300 hover:-translate-y-1 hover:shadow-xl">
              <div className="overflow-hidden relative bg-[#f1efe9]">
                <Link
                  to={`/product/${product._id}`}
                  aria-label={`View ${product.title || product.name || "product"}`}
                  className="block"
                >
                  <img
                    src={getProductImage(product)}
                    alt={product.title || product.name || "Product"}
                    className="h-[190px] sm:h-[280px] lg:h-[330px] w-full object-cover group-hover:scale-105 transition-transform duration-700"
                    onError={(event) => { event.currentTarget.src = "https://placehold.co/500x600?text=Product"; }}
                  />
                </Link>

                <button
                  type="button"
                  aria-label="Add or remove from wishlist"
                  onClick={() => onToggleWishlist(product)}
                  className={`absolute top-2 right-2 sm:top-4 sm:right-4 w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center shadow-sm transition text-xs sm:text-sm ${
                    wishlistItems.find((item) => item._id === product._id)
                      ? "bg-[#a66b4f] text-white"
                      : "bg-[#faf9f6] text-[#30362c] hover:bg-[#a66b4f] hover:text-white"
                  }`}
                >
                  <FaHeart />
                </button>
              </div>

              <div className="p-3 sm:p-5">
                <Link to={`/product/${product._id}`} className="block hover:text-[#a66b4f] transition">
                  <h3 className="font-semibold text-sm sm:text-base text-[#30362c] line-clamp-1">
                    {product.title || product.name}
                  </h3>
                </Link>

                <p className="text-[#85847c] text-xs sm:text-sm mt-1 line-clamp-1">
                  {product.brand}
                </p>

                <div className="mt-2 flex items-baseline gap-2 flex-wrap">
                  <p className="font-semibold text-sm sm:text-base text-[#30362c]">
                    ₹{getProductPrice(product)}
                  </p>

                  {getProductOriginalPrice(product) > 0 && (
                    <p className="text-xs sm:text-sm text-[#99968d] line-through">
                      ₹{getProductOriginalPrice(product)}
                    </p>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => onAddToCart(product)}
                  className="mt-3 sm:mt-5 w-full bg-[#30362c] text-white py-2.5 sm:py-3 text-xs sm:text-sm tracking-wide hover:bg-[#5e6450] transition font-medium"
                >
                  Add to cart
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default function Home() {
  const [showMoreProducts, setShowMoreProducts] = useState(false);
  const [allProducts, setAllProducts] = useState([]);
  const [loadingProducts, setLoadingProducts] = useState(true);
  const [recommendedProducts, setRecommendedProducts] = useState([]);
  const [recommendationsLoading, setRecommendationsLoading] = useState(true);
  const [recommendationMessage, setRecommendationMessage] = useState("");

  const { addToCart } = useCart();
  const { wishlistItems, addToWishlist, removeFromWishlist } = useWishlist();
  const navigate = useNavigate();

  const [popup, setPopup] = useState({
    show: false,
    text: "",
  });
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterMessage, setNewsletterMessage] = useState("");

  const showPopupMessage = (message) => {
    setPopup({ show: true, text: message });

    setTimeout(() => {
      setPopup({ show: false, text: "" });
    }, 2000);
  };

  // ======================================================
  // DELIVERY LOCATION BAR
  // ======================================================
  const [deliveryLocation, setDeliveryLocation] = useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem("deliveryLocation") || "null"
      );
    } catch {
      return null;
    }
  });

  const [deliveryInput, setDeliveryInput] = useState("");
  const [checkingLocation, setCheckingLocation] = useState(false);
  const [locationError, setLocationError] = useState("");
  const [editingLocation, setEditingLocation] = useState(false);

  const saveDeliveryLocation = (location) => {
    setDeliveryLocation(location);
    setEditingLocation(false);
    setLocationError("");

    try {
      localStorage.setItem(
        "deliveryLocation",
        JSON.stringify(location)
      );
    } catch (storageError) {
      console.error(storageError);
    }
  };

  const checkDeliveryLocation = async () => {
    const query = deliveryInput.trim();

    if (!query) {
      setLocationError("Enter an address, city or pincode");
      return;
    }

    try {
      setCheckingLocation(true);
      setLocationError("");

      if (/^\d{6}$/.test(query)) {
        const response = await axios.get(
          `${API_URL}/location/pincode/${query}`
        );

        if (!response.data?.success) {
          throw new Error("Pincode not found");
        }

        saveDeliveryLocation({
          label: `${response.data.city}, ${response.data.state}`,
          pincode: query,
        });
      } else {
        const response = await axios.get(
          `${API_URL}/location/search`,
          {
            params: { q: query },
          }
        );

        if (!response.data?.success) {
          throw new Error("Location not found");
        }

        saveDeliveryLocation({
          label:
            [response.data.city, response.data.state]
              .filter(Boolean)
              .join(", ") || query,
          pincode: response.data.pincode || "",
        });
      }
    } catch (checkError) {
      console.error("Delivery location check error:", checkError);

      setLocationError(
        "Could not find that location. Try a different city name or pincode."
      );
    } finally {
      setCheckingLocation(false);
    }
  };

  const detectDeliveryLocation = () => {
    if (!navigator.geolocation) {
      return;
    }

    setCheckingLocation(true);
    setLocationError("");

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const { latitude, longitude } = position.coords;

          const response = await axios.get(
            `${API_URL}/location/reverse`,
            {
              params: { lat: latitude, lon: longitude },
            }
          );

          if (!response.data?.success) {
            throw new Error("Reverse geocoding failed");
          }

          saveDeliveryLocation({
            label:
              [response.data.city, response.data.state]
                .filter(Boolean)
                .join(", ") || "Detected location",
            pincode: response.data.pincode || "",
          });
        } catch (detectError) {
          console.error("Auto-detect location error:", detectError);
        } finally {
          setCheckingLocation(false);
        }
      },
      () => {
        // Permission denied or unavailable — silently fall back
        // to manual entry, no error shown on first-load auto-detect.
        setCheckingLocation(false);
      }
    );
  };

  useEffect(() => {
    if (deliveryLocation) {
      return;
    }

    // If the customer is logged in and already has a saved
    // default address, use that instead of guessing from GPS.
    try {
      const savedCustomer = JSON.parse(
        localStorage.getItem("customer") || "null"
      );

      const defaultAddress = savedCustomer?.addresses?.find(
        (entry) => entry.isDefault
      ) || savedCustomer?.addresses?.[0];

      if (defaultAddress?.city) {
        saveDeliveryLocation({
          label: [defaultAddress.city, defaultAddress.state]
            .filter(Boolean)
            .join(", "),
          pincode: defaultAddress.pincode || "",
        });

        return;
      }
    } catch (parseError) {
      console.error(parseError);
    }

    detectDeliveryLocation();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const heroSlides = [
    {
      title: "OGY",
      subtitle: "Fashion • Cosmetics • Jewellery",
      description:
        "One store for clothes, beauty, jewellery, accessories and lifestyle products.",
      images: [
        "https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=500&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=500&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=500&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=500&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1523398002811-999ca8dec234?q=80&w=500&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=500&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1542272604-787c3835535d?q=80&w=500&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1556228578-8c89e6adf883?q=80&w=500&auto=format&fit=crop",
      ],
    },
    {
      title: "STYLE FOR EVERYONE",
      subtitle: "Men • Women • Kids",
      description:
        "Shop fresh clothing collections for every age, every season and every occasion.",
      images: [
        "https://images.unsplash.com/photo-1496747611176-843222e1e57c?q=80&w=500&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=500&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=500&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?q=80&w=500&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1514996937319-344454492b37?q=80&w=500&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1593032465171-8bdcf53d0f2f?q=80&w=500&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1521369909029-2afed882baee?q=80&w=500&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1542272604-787c3835535d?q=80&w=500&auto=format&fit=crop",
      ],
    },
    {
      title: "BEAUTY & CARE",
      subtitle: "Skincare • Makeup • Grooming",
      description:
        "Explore cosmetics, perfumes, face wash, creams, shampoos and grooming essentials.",
      images: [
        "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=500&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1556228578-8c89e6adf883?q=80&w=500&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=500&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=500&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1625772452859-1c03d5bf1137?q=80&w=500&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1526947425960-945c6e72858f?q=80&w=500&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=500&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1621607512022-6aecc4fed814?q=80&w=500&auto=format&fit=crop",
      ],
    },
    {
      title: "LIFESTYLE PICKS",
      subtitle: "Accessories • Jewellery • Daily Needs",
      description:
        "Find jewellery, caps, bottles, towels, umbrellas and useful lifestyle products.",
      images: [
        "https://images.unsplash.com/photo-1602143407151-7111542de6e8?q=80&w=500&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1521369909029-2afed882baee?q=80&w=500&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1582735689369-4fe89db7114c?q=80&w=500&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=500&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1586350977771-b3b0abd50c82?q=80&w=500&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?q=80&w=500&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=500&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=500&auto=format&fit=crop",
      ],
    },
  ];

  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) =>
        prev === heroSlides.length - 1 ? 0 : prev + 1
      );
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const { data } = await axios.get(`${API_URL}/products`);
        setAllProducts(Array.isArray(data) ? data : data.products || []);
      } catch (error) {
        console.log("Error fetching products", error);
        setAllProducts([]);
      } finally {
        setLoadingProducts(false);
      }
    };

    fetchProducts();
  }, []);

  useEffect(() => {
    const fetchRecommendations = async () => {
      let customer = null;

      try {
        customer = JSON.parse(
          localStorage.getItem("customer") || "null"
        );
      } catch (error) {
        console.error("Customer data parse error:", error);
      }

      try {
        setRecommendationsLoading(true);

        if (customer?._id) {
          const response = await axios.get(
            `${API_URL}/products/recommendations/customer/${customer._id}?limit=36`
          );

          const products = Array.isArray(response.data?.recommendations)
            ? response.data.recommendations
            : [];

          setRecommendedProducts(products);

          setRecommendationMessage(
            response.data?.personalized
              ? "Based on products you recently viewed"
              : "Popular products selected for you"
          );
        } else {
          const response = await axios.get(
            `${API_URL}/products`,
            {
              params: {
                inStock: true,
                sort: "mostSold",
                limit: 36,
              },
            }
          );

          const products = Array.isArray(response.data)
            ? response.data
            : Array.isArray(response.data?.products)
              ? response.data.products
              : [];

          setRecommendedProducts(products);
          setRecommendationMessage("Popular products you may like");
        }
      } catch (error) {
        console.error(
          "Recommendation fetch error:",
          error.response?.data || error.message
        );

        setRecommendedProducts([]);
        setRecommendationMessage(
          "Recommendations are currently unavailable"
        );
      } finally {
        setRecommendationsLoading(false);
      }
    };

    fetchRecommendations();
  }, []);

  const featuredCategories = [
    {
      title: "T-Shirts",
      image:
        "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=1200&auto=format&fit=crop",
    },
    {
      title: "Lowers",
      image:
        "https://images.unsplash.com/photo-1506629905607-d9c297d5d95f?q=80&w=1200&auto=format&fit=crop",
    },
    {
      title: "Gym Fit",
      image:
        "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=1200&auto=format&fit=crop",
    },
    {
      title: "Swimming Costumes",
      image:
        "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1200&auto=format&fit=crop",
    },
    {
      title: "Jeans",
      image:
        "https://images.unsplash.com/photo-1542272604-787c3835535d?q=80&w=1200&auto=format&fit=crop",
    },
    {
      title: "Cargo Pants",
      image:
        "https://images.unsplash.com/photo-1514996937319-344454492b37?q=80&w=1200&auto=format&fit=crop",
    },
    {
      title: "Shampoo",
      image:
        "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=1200&auto=format&fit=crop",
    },
    {
      title: "Face Cream",
      image:
        "https://images.unsplash.com/photo-1556228578-8c89e6adf883?q=80&w=1200&auto=format&fit=crop",
    },
  ];

  const moreCategories = [
    {
      title: "Perfumes",
      image:
        "https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=1200&auto=format&fit=crop",
    },
    {
      title: "Body Wash",
      image:
        "https://images.unsplash.com/photo-1556228578-dd6c7c4f0c89?q=80&w=1200&auto=format&fit=crop",
    },
    {
      title: "Makeup",
      image:
        "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=1200&auto=format&fit=crop",
    },
    {
      title: "Caps",
      image:
        "https://images.unsplash.com/photo-1521369909029-2afed882baee?q=80&w=1200&auto=format&fit=crop",
    },
    {
      title: "Towels",
      image:
        "https://images.unsplash.com/photo-1582735689369-4fe89db7114c?q=80&w=1200&auto=format&fit=crop",
    },
    {
      title: "Bottles",
      image:
        "https://images.unsplash.com/photo-1602143407151-7111542de6e8?q=80&w=1200&auto=format&fit=crop",
    },
  ];

  const safeProducts = Array.isArray(allProducts) ? allProducts : [];

  const newDrops = [...safeProducts]
    .sort(
      (a, b) =>
        new Date(b.createdAt || b.updatedAt || 0) -
        new Date(a.createdAt || a.updatedAt || 0)
    )
    .slice(0, 12);

  const mostSoldProducts = [...safeProducts].sort(
    (a, b) =>
      Number(b.sold || b.totalSold || b.orderCount || b.sales || 0) -
      Number(a.sold || a.totalSold || a.orderCount || a.sales || 0)
  );

  const mostSoldRow1 = mostSoldProducts.slice(0, 12);
  const mostSoldRow2 = mostSoldProducts.slice(12, 24);
  const mostSoldRow3 = mostSoldProducts.slice(24, 36);

  const recommendedRow1 = recommendedProducts.slice(0, 12);
  const recommendedRow2 = recommendedProducts.slice(12, 24);
  const recommendedRow3 = recommendedProducts.slice(24, 36);

  const getDefaultColor = (product) => {
    return product.colors?.[0] || null;
  };

  const getDefaultSize = (product) => {
    return product.colors?.[0]?.sizes?.[0] || null;
  };

  const handleAddToCart = async (product) => {
    const defaultColor = getDefaultColor(product);
    const defaultSize = getDefaultSize(product);

    if (defaultSize && Number(defaultSize.stock) <= 0) {
      showPopupMessage("Product out of stock ❌");
      return;
    }

    const resolvedPrice = Number(defaultSize?.price || product.minimumPrice || product.price || 0);
    if (!resolvedPrice) {
      showPopupMessage("Price is not available for this product ❌");
      return;
    }

    addToCart({
      ...product,
      title: product.name,
      image: getProductImage(product),
      selectedColor: defaultColor?.colorName || "Default",
      selectedSize: defaultSize?.size || "Default",
      price: resolvedPrice,
      originalPrice:
        Number(defaultSize?.originalPrice) > 0
          ? defaultSize.originalPrice
          : (product.minimumOriginalPrice || product.originalPrice),
      quantity: 1,
    });

    let customer = null;
    try {
      customer = JSON.parse(localStorage.getItem("customer") || "null");
    } catch {
      customer = null;
    }

    if (customer?._id) {
      try {
        await axios.post(`${API_URL}/cart/add`, {
          userId: customer._id,
          productId: product._id,
          quantity: 1,
          color: defaultColor?.colorName || "Default",
          size: defaultSize?.size || "Default",
        });
      } catch (error) {
        console.log("Cart API error:", error);
      }
    }

    showPopupMessage("Added To Cart 🛒");
  };

  const toggleWishlist = async (product) => {
    let customer = null;
    try {
      customer = JSON.parse(localStorage.getItem("customer") || "null");
    } catch {
      customer = null;
    }

    const exists = wishlistItems.some((item) => item._id === product._id);
    const defaultSize = getDefaultSize(product);

    // Update the UI immediately. The wishlist remains usable for guests too.
    if (exists) {
      removeFromWishlist(product._id);
      showPopupMessage("Removed from Wishlist ❌");
    } else {
      addToWishlist({
        ...product,
        title: product.title || product.name,
        image: getProductImage(product),
        price: Number(defaultSize?.price) > 0
          ? defaultSize.price
          : (product.minimumPrice || product.price || 0),
        originalPrice: Number(defaultSize?.originalPrice) > 0
          ? defaultSize.originalPrice
          : (product.minimumOriginalPrice || product.originalPrice || 0),
      });
      showPopupMessage("Added to Wishlist ❤️");
    }

    if (customer?._id) {
      try {
        await axios.post(`${API_URL}/wishlist/${exists ? "remove" : "add"}`, {
          userId: customer._id,
          productId: product._id,
        });
      } catch (error) {
        console.warn("Wishlist sync unavailable; saved locally:", error.message);
      }
    }
  };

  return (
    <div className="min-h-screen overflow-hidden bg-[#faf9f6] pt-[64px] text-[#30362c] sm:pt-[90px]">
      {popup.show && (
        <div className="fixed inset-0 flex items-center justify-center z-[5000] pointer-events-none px-4">
          <div className="bg-[#30362c] text-white px-7 sm:px-10 py-5 sm:py-6 shadow-2xl border border-white/20">
            <h2 className="text-base sm:text-xl font-medium tracking-wide">
              {popup.text}
            </h2>
          </div>
        </div>
      )}

      <Navbar variant="home" />

      {/* Delivery location */}
      <div className="px-4 sm:px-8 lg:px-12 py-3 sm:py-4 border-b border-[#e4e1da] bg-[#f1efe9] text-sm">
        {deliveryLocation && !editingLocation ? (
          <div className="flex flex-wrap items-center gap-3">
            <FaMapMarkerAlt className="text-[#5e6450] text-base" />

            <p className="text-[#77766f]">
              Delivering to:{" "}
              <span className="font-semibold text-[#30362c]">
                {deliveryLocation.label}
                {deliveryLocation.pincode
                  ? ` - ${deliveryLocation.pincode}`
                  : ""}
              </span>
            </p>

            <button
              type="button"
              onClick={() => {
                setDeliveryInput(deliveryLocation.label || "");
                setEditingLocation(true);
              }}
              className="ml-1 text-[#5e6450] font-semibold underline underline-offset-4 hover:text-[#a66b4f]"
            >
              Change
            </button>
          </div>
        ) : (
          <div className="flex flex-col gap-2 w-full lg:max-w-2xl">
            <div className="flex items-center gap-2 sm:gap-3">
              <input
                type="text"
                value={deliveryInput}
                onChange={(event) => setDeliveryInput(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter") {
                    event.preventDefault();
                    checkDeliveryLocation();
                  }
                }}
                placeholder="Enter delivery address, city or pincode"
                className="w-full border border-[#d9d5ca] px-4 sm:px-5 py-3 outline-none focus:border-[#5e6450] bg-[#faf9f6] text-[#30362c] placeholder:text-[#99968d]"
              />

              <button
                type="button"
                onClick={checkDeliveryLocation}
                disabled={checkingLocation}
                className="bg-[#30362c] text-white px-5 sm:px-7 py-3 hover:bg-[#5e6450] transition font-medium disabled:opacity-50"
              >
                {checkingLocation ? "Checking..." : "Check"}
              </button>

              {deliveryLocation && (
                <button
                  type="button"
                  onClick={() => setEditingLocation(false)}
                  aria-label="Close location editor"
                  className="w-11 h-11 flex-shrink-0 border border-[#d9d5ca] flex items-center justify-center hover:bg-[#30362c] hover:text-white transition"
                >
                  <FaTimes />
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={detectDeliveryLocation}
              className="self-start text-xs font-semibold tracking-wide text-[#5e6450] hover:text-[#a66b4f]"
            >
              <FaMapMarkerAlt className="inline mr-1" />
              Use my current location
            </button>

            {locationError && (
              <p className="text-sm font-medium text-red-700">
                {locationError}
              </p>
            )}
          </div>
        )}
      </div>

      {/* Editorial hero */}
      <section className="bg-[#f1efe9]">
        <div className="grid lg:grid-cols-[0.9fr_1.1fr] min-h-[540px] lg:min-h-[650px]">
          <div className="flex flex-col justify-center px-6 sm:px-12 lg:px-16 xl:px-24 py-12 sm:py-16 lg:py-20 order-2 lg:order-1">
            <p className="text-[10px] sm:text-xs uppercase tracking-[0.28em] font-semibold text-[#7b7b6e] mb-5">
              The OGY edit · New season, new perspective
            </p>

            <h1 className="font-serif text-5xl sm:text-6xl xl:text-7xl leading-[1.04] tracking-tight text-[#30362c]">
              {heroSlides[currentImage].title === "OGY"
                ? "Style, made"
                : heroSlides[currentImage].title.toLowerCase().replace(/\b\w/g, (letter) => letter.toUpperCase())}
              {heroSlides[currentImage].title === "OGY" && (
                <span className="block italic text-[#5e6450]">personal.</span>
              )}
            </h1>

            <p className="mt-5 text-sm sm:text-base uppercase tracking-[0.16em] text-[#5e6450] font-medium">
              {heroSlides[currentImage].subtitle}
            </p>

            <p className="mt-5 sm:mt-6 text-sm sm:text-base text-[#77766f] leading-7 max-w-lg">
              {heroSlides[currentImage].description}
            </p>

            <div className="flex flex-wrap gap-3 mt-8 sm:mt-10">
              <Link
                to="/men"
                className="inline-flex items-center justify-center bg-[#30362c] text-white px-7 sm:px-9 py-3.5 text-xs sm:text-sm uppercase tracking-[0.14em] font-semibold hover:bg-[#5e6450] transition"
              >
                Shop the collection
              </Link>

              <Link
                to="/cosmetics"
                className="inline-flex items-center justify-center border border-[#a9a79c] text-[#30362c] px-7 sm:px-9 py-3.5 text-xs sm:text-sm uppercase tracking-[0.14em] font-semibold hover:bg-[#30362c] hover:text-white hover:border-[#30362c] transition"
              >
                Explore beauty
              </Link>
            </div>

            <div className="flex items-center gap-3 mt-10 sm:mt-14">
              {heroSlides.map((_, index) => (
                <button
                  key={index}
                  type="button"
                  aria-label={`Show hero slide ${index + 1}`}
                  onClick={() => setCurrentImage(index)}
                  className={`h-[3px] transition-all duration-300 ${
                    currentImage === index
                      ? "w-10 bg-[#30362c]"
                      : "w-5 bg-[#c9c6bb] hover:bg-[#77766f]"
                  }`}
                />
              ))}
              <span className="ml-2 text-[10px] tracking-[0.2em] text-[#77766f]">
                0{currentImage + 1} / 0{heroSlides.length}
              </span>
            </div>
          </div>

          <div className="relative min-h-[300px] sm:min-h-[430px] lg:min-h-full order-1 lg:order-2 grid grid-cols-4 grid-rows-2 gap-1.5 sm:gap-2 p-2 sm:p-3">
            {heroSlides[currentImage].images.slice(0, 8).map((img, index) => (
              <div
                key={`${currentImage}-${index}`}
                className={`overflow-hidden bg-[#e4e1da] ${
                  index === 0 || index === 5 ? "row-span-2" : ""
                }`}
              >
                <img
                  src={img}
                  alt=""
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
            ))}
            <div className="absolute bottom-6 right-6 sm:bottom-10 sm:right-10 bg-[#faf9f6]/90 px-4 py-3 sm:px-6 sm:py-4">
              <p className="text-[9px] sm:text-[10px] uppercase tracking-[0.22em] text-[#77766f]">
                Curated for everyday
              </p>
              <p className="font-serif italic text-lg sm:text-2xl text-[#30362c]">
                Your style story
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured categories */}
      <section className="px-4 sm:px-8 lg:px-12 py-14 sm:py-20 lg:py-24 bg-[#faf9f6]">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8 sm:mb-12">
          <div>
            <p className="text-[10px] sm:text-xs uppercase tracking-[0.25em] text-[#a66b4f] font-semibold mb-3">
              Find your next favourite
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#30362c]">
              Shop by category
            </h2>
            <p className="text-[#77766f] mt-3 text-sm sm:text-base">
              Considered pieces for fashion, beauty and everyday living.
            </p>
          </div>
          <span className="text-xs uppercase tracking-[0.18em] text-[#77766f]">
            The OGY selection
          </span>
        </div>

        <div className="relative">
          <button
            type="button"
            aria-label="Scroll categories left"
            onClick={() => {
              document.getElementById("categorySlider")?.scrollBy({
                left: -500,
                behavior: "smooth",
              });
            }}
            className="hidden sm:flex absolute left-2 top-1/2 -translate-y-1/2 z-20 bg-[#faf9f6] border border-[#e4e1da] text-[#30362c] hover:bg-[#30362c] hover:text-white transition w-10 h-10 rounded-full shadow-md items-center justify-center"
          >
            ❮
          </button>

          <button
            type="button"
            aria-label="Scroll categories right"
            onClick={() => {
              document.getElementById("categorySlider")?.scrollBy({
                left: 500,
                behavior: "smooth",
              });
            }}
            className="hidden sm:flex absolute right-2 top-1/2 -translate-y-1/2 z-20 bg-[#faf9f6] border border-[#e4e1da] text-[#30362c] hover:bg-[#30362c] hover:text-white transition w-10 h-10 rounded-full shadow-md items-center justify-center"
          >
            ❯
          </button>

          <div
            id="categorySlider"
            className="flex gap-3 sm:gap-5 overflow-x-auto scroll-smooth scrollbar-hide pb-4"
          >
            {featuredCategories.map((item, index) => (
              <div
                key={index}
                onClick={() => navigate(getCategoryDestination(item.title))}
                role="link"
                tabIndex={0}
                onKeyDown={(event) => {
                  if (event.key === "Enter") navigate(getCategoryDestination(item.title));
                }}
                className="min-w-[65%] max-w-[65%] sm:min-w-[32%] sm:max-w-[32%] lg:min-w-[23%] lg:max-w-[23%] flex-shrink-0 group cursor-pointer"
              >
                <div className="relative h-[250px] sm:h-[340px] lg:h-[410px] overflow-hidden bg-[#f1efe9]">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/5 to-transparent" />

                  <div className="absolute bottom-5 left-5 sm:bottom-7 sm:left-7 text-white">
                    <p className="text-[9px] sm:text-[10px] uppercase tracking-[0.2em] mb-2 text-white/80">
                      Explore
                    </p>
                    <h3 className="font-serif text-2xl sm:text-3xl">
                      {item.title}
                    </h3>
                    <span className="inline-block mt-3 text-[10px] uppercase tracking-[0.18em] border-b border-white pb-1">
                      Shop now
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-center mt-8 sm:mt-10">
          <button
            type="button"
            onClick={() => setShowMoreProducts(!showMoreProducts)}
            className="border border-[#30362c] text-[#30362c] px-7 sm:px-9 py-3 text-xs uppercase tracking-[0.16em] font-semibold hover:bg-[#30362c] hover:text-white transition"
          >
            {showMoreProducts ? "Show fewer categories" : "View all categories"}
          </button>
        </div>

        {showMoreProducts && (
          <div className="mt-8 sm:mt-12 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-5">
            {moreCategories.map((item, index) => (
              <button
                type="button"
                key={index}
                onClick={() => navigate(getCategoryDestination(item.title))}
                aria-label={`Shop ${item.title}`}
                className="relative h-[160px] sm:h-[230px] overflow-hidden group text-left bg-[#f1efe9]"
              >
                <img
                  src={item.image}
                  alt=""
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-black/35 group-hover:bg-black/45 transition" />
                <div className="absolute bottom-4 left-4 text-white">
                  <h3 className="font-serif text-lg sm:text-xl">{item.title}</h3>
                </div>
              </button>
            ))}
          </div>
        )}
      </section>

      {/* New arrivals */}
      <section className="px-4 sm:px-8 lg:px-12 py-14 sm:py-20 bg-[#f1efe9]">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8 sm:mb-12">
          <div>
            <p className="text-[10px] sm:text-xs uppercase tracking-[0.25em] text-[#a66b4f] font-semibold mb-3">
              Just landed
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#30362c]">
              New arrivals
            </h2>
            <p className="text-[#77766f] mt-3 text-sm sm:text-base max-w-xl">
              Fresh finds and considered essentials, selected for the season ahead.
            </p>
          </div>
          <Link
            to="/search"
            className="text-xs uppercase tracking-[0.16em] font-semibold text-[#5e6450] border-b border-[#5e6450] pb-1 hover:text-[#a66b4f] hover:border-[#a66b4f] transition self-start sm:self-auto"
          >
            Discover all
          </Link>
        </div>

        {loadingProducts ? (
          <p className="text-center text-[#77766f] text-sm py-12">
            Loading products...
          </p>
        ) : newDrops.length > 0 ? (
          <ProductSlider
            id="newDropSlider"
            products={newDrops}
            wishlistItems={wishlistItems}
            onToggleWishlist={toggleWishlist}
            onAddToCart={handleAddToCart}
          />
        ) : (
          <p className="text-center text-[#77766f] text-sm py-12">
            No newly added products found
          </p>
        )}
      </section>

      {/* Best sellers */}
      <section className="px-4 sm:px-8 lg:px-12 py-14 sm:py-20 bg-[#faf9f6]">
        <div className="mb-8 sm:mb-12">
          <p className="text-[10px] sm:text-xs uppercase tracking-[0.25em] text-[#a66b4f] font-semibold mb-3">
            Most loved
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#30362c]">
            Best sellers
          </h2>
          <p className="text-[#77766f] text-sm sm:text-base mt-3 max-w-xl">
            Customer favourites worth coming back for — the pieces everyone is talking about.
          </p>
        </div>

        {loadingProducts ? (
          <p className="text-center text-[#77766f] text-sm py-12">
            Loading products...
          </p>
        ) : (
          <div className="space-y-10 sm:space-y-14">
            {mostSoldRow1.length > 0 && (
              <ProductSlider
                id="mostSoldSlider1"
                products={mostSoldRow1}
                wishlistItems={wishlistItems}
                onToggleWishlist={toggleWishlist}
                onAddToCart={handleAddToCart}
              />
            )}

            {mostSoldRow2.length > 0 && (
              <ProductSlider
                id="mostSoldSlider2"
                products={mostSoldRow2}
                wishlistItems={wishlistItems}
                onToggleWishlist={toggleWishlist}
                onAddToCart={handleAddToCart}
              />
            )}

            {mostSoldRow3.length > 0 && (
              <ProductSlider
                id="mostSoldSlider3"
                products={mostSoldRow3}
                wishlistItems={wishlistItems}
                onToggleWishlist={toggleWishlist}
                onAddToCart={handleAddToCart}
              />
            )}
          </div>
        )}
      </section>

      {/* Recommendations */}
      <section className="px-4 sm:px-8 lg:px-12 py-14 sm:py-20 bg-[#f1efe9]">
        <div className="max-w-[1500px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-8 sm:mb-12">
            <div>
              <p className="text-[10px] sm:text-xs uppercase tracking-[0.25em] text-[#a66b4f] font-semibold">
                Picked specially for you
              </p>

              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#30362c] mt-3">
                Recommended for you
              </h2>

              <p className="text-[#77766f] mt-3 text-sm sm:text-base">
                {recommendationMessage}
              </p>
            </div>

            {recommendedProducts.length > 0 && (
              <Link
                to="/search"
                className="inline-flex items-center justify-center border border-[#30362c] text-[#30362c] px-7 py-3 text-xs uppercase tracking-[0.15em] font-semibold hover:bg-[#30362c] hover:text-white transition self-start"
              >
                Explore more
              </Link>
            )}
          </div>

          {recommendationsLoading ? (
            <div className="py-16 text-center">
              <div className="w-10 h-10 border-2 border-[#d9d5ca] border-t-[#30362c] rounded-full animate-spin mx-auto" />
              <p className="mt-5 text-[#77766f] text-sm">
                Preparing recommendations...
              </p>
            </div>
          ) : recommendedProducts.length === 0 ? (
            <div className="bg-[#faf9f6] border border-[#e4e1da] p-8 sm:p-14 text-center">
              <h3 className="font-serif text-2xl sm:text-3xl text-[#30362c]">
                No recommendations yet
              </h3>
              <p className="text-[#77766f] mt-3 text-sm sm:text-base max-w-lg mx-auto leading-7">
                Browse a few products and we will start suggesting products based on your interests.
              </p>
              <Link
                to="/search"
                className="inline-block mt-6 bg-[#30362c] text-white px-8 py-3 text-xs uppercase tracking-[0.15em] font-semibold hover:bg-[#5e6450] transition"
              >
                Browse products
              </Link>
            </div>
          ) : (
            <div className="space-y-10 sm:space-y-14">
              {recommendedRow1.length > 0 && (
                <ProductSlider
                  id="recommendedSlider1"
                  products={recommendedRow1}
                  wishlistItems={wishlistItems}
                  onToggleWishlist={toggleWishlist}
                  onAddToCart={handleAddToCart}
                />
              )}

              {recommendedRow2.length > 0 && (
                <ProductSlider
                  id="recommendedSlider2"
                  products={recommendedRow2}
                  wishlistItems={wishlistItems}
                  onToggleWishlist={toggleWishlist}
                  onAddToCart={handleAddToCart}
                />
              )}

              {recommendedRow3.length > 0 && (
                <ProductSlider
                  id="recommendedSlider3"
                  products={recommendedRow3}
                  wishlistItems={wishlistItems}
                  onToggleWishlist={toggleWishlist}
                  onAddToCart={handleAddToCart}
                />
              )}
            </div>
          )}
        </div>
      </section>

      {/* Brand feature strip */}
      <section className="px-4 sm:px-8 lg:px-12 py-12 sm:py-16 bg-[#faf9f6]">
        <div className="max-w-[1500px] mx-auto grid sm:grid-cols-3 gap-8 sm:gap-5 border-y border-[#e4e1da] py-8 sm:py-10">
          <div className="text-center px-3">
            <p className="font-serif text-xl sm:text-2xl text-[#30362c]">Curated collections</p>
            <p className="text-xs text-[#77766f] mt-2 tracking-wide">A considered edit across every category</p>
          </div>
          <div className="text-center px-3 sm:border-x sm:border-[#e4e1da]">
            <p className="font-serif text-xl sm:text-2xl text-[#30362c]">Everyday expression</p>
            <p className="text-xs text-[#77766f] mt-2 tracking-wide">Style and essentials for your own story</p>
          </div>
          <div className="text-center px-3">
            <p className="font-serif text-xl sm:text-2xl text-[#30362c]">One destination</p>
            <p className="text-xs text-[#77766f] mt-2 tracking-wide">Fashion, beauty, jewellery and more</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#30362c] text-[#faf9f6] px-4 sm:px-8 lg:px-12 pt-14 sm:pt-20 pb-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12 max-w-[1600px] mx-auto">
          <div>
            <h2 className="font-serif text-4xl tracking-[0.16em]">OGY</h2>
            <p className="mt-5 text-[#d0d0c7] leading-7 text-sm max-w-xs">
              OGY brings fashion, cosmetics, jewellery and daily lifestyle products together in one thoughtful shopping experience.
            </p>
          </div>

          <div>
            <h3 className="text-xs uppercase tracking-[0.2em] font-semibold mb-6">
              Shop
            </h3>
            <div className="space-y-3.5 text-[#d0d0c7] text-sm flex flex-col items-start">
              {[
                ["Men", "/men"],
                ["Women", "/women"],
                ["Kids", "/kids"],
                ["Cosmetics", "/cosmetics"],
                ["Jewellery", "/jewellery"],
                ["New Born", "/newborn"],
                ["Brands", "/brands"],
              ].map(([label, to]) => (
                <Link key={to} to={to} className="hover:text-white hover:translate-x-1 transition">
                  {label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-xs uppercase tracking-[0.2em] font-semibold mb-6">
              Customer care
            </h3>
            <div className="space-y-3.5 text-[#d0d0c7] text-sm flex flex-col items-start">
              <Link to="/help" className="hover:text-white hover:translate-x-1 transition">FAQs & Help</Link>
              <Link to="/help" className="hover:text-white hover:translate-x-1 transition">Shipping & Returns</Link>
              <Link to="/help" className="hover:text-white hover:translate-x-1 transition">Contact Us</Link>
              <Link to="/my-orders" className="hover:text-white hover:translate-x-1 transition">Track My Order</Link>
            </div>
          </div>

          <div>
            <h3 className="text-xs uppercase tracking-[0.2em] font-semibold mb-6">
              The OGY newsletter
            </h3>
            <p className="text-[#d0d0c7] text-sm leading-6 mb-4">
              Sign up for new arrivals, thoughtful edits and updates.
            </p>

            <form
              onSubmit={(event) => {
                event.preventDefault();
                const email = newsletterEmail.trim();
                if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                  setNewsletterMessage("Please enter a valid email address.");
                  return;
                }
                try {
                  const saved = JSON.parse(localStorage.getItem("ogyNewsletterEmails") || "[]");
                  const existing = Array.isArray(saved) ? saved : [];
                  if (!existing.includes(email)) existing.push(email);
                  localStorage.setItem("ogyNewsletterEmails", JSON.stringify(existing));
                  setNewsletterMessage("Thanks for subscribing!");
                  setNewsletterEmail("");
                } catch (error) {
                  console.error("Newsletter subscription could not be saved:", error);
                  setNewsletterMessage("Subscription could not be saved in this browser. Please try again.");
                }
              }}
            >
              <input
                type="email"
                required
                value={newsletterEmail}
                onChange={(event) => setNewsletterEmail(event.target.value)}
                placeholder="Your email address"
                aria-label="Email address for newsletter"
                className="w-full px-4 py-3 bg-transparent border border-[#777b6e] text-white placeholder:text-[#c1c2b9] outline-none focus:border-white text-sm"
              />

              <button
                type="submit"
                className="mt-3 w-full bg-[#f1efe9] text-[#30362c] py-3 text-xs uppercase tracking-[0.16em] font-semibold hover:bg-white transition"
              >
                Subscribe
              </button>
              {newsletterMessage && (
                <p role="status" className="mt-3 text-sm text-[#e7d5c9]">
                  {newsletterMessage}
                </p>
              )}
            </form>
          </div>
        </div>

        <div className="max-w-[1600px] mx-auto border-t border-white/20 mt-14 sm:mt-20 pt-7 flex flex-col sm:flex-row justify-between gap-3 text-[#c1c2b9] text-[10px] uppercase tracking-[0.15em]">
          <p>© 2026 OGY. All rights reserved.</p>
          <p>Made for your everyday style.</p>
        </div>
      </footer>
    </div>
  );
}
