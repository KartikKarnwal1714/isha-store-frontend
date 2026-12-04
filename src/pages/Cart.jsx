
import { useState, useEffect } from "react";
import { useCart } from "../CartContext";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

import {
  FaShoppingCart,
  FaTrash,
  FaPlus,
  FaMinus,
  FaMapMarkerAlt,
} from "react-icons/fa";

import Navbar from "../components/Navbar";
import { API_URL } from "../utils/apiUrl";

export default function Cart() {
  const navigate = useNavigate();

  const {
    cartItems,
    removeFromCart,
    updateQuantity,
    clearCart,
    setSelectedAddress,
  } = useCart();

  const [coupon, setCoupon] = useState("");
  const [availableCoupons, setAvailableCoupons] = useState([]);
  const [appliedCoupon, setAppliedCoupon] = useState("");
  const [discount, setDiscount] = useState(0);
  const [couponLoading, setCouponLoading] = useState(false);

  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [pincode, setPincode] = useState("");

  const [savedAddresses, setSavedAddresses] = useState([]);
  const [selectedAddressId, setSelectedAddressId] = useState("");
  const [addressesLoading, setAddressesLoading] = useState(false);
  const [useManualAddress, setUseManualAddress] = useState(false);

  const getCartItemPrice = (item) => {
    return Number(
      item.price ||
        item.selectedSize?.price ||
        item.minimumPrice ||
        item.colors?.[0]?.sizes?.[0]?.price ||
        0
    );
  };

  const getCartItemOriginalPrice = (item) => {
    return Number(
      item.originalPrice ||
        item.selectedSize?.originalPrice ||
        item.minimumOriginalPrice ||
        item.colors?.[0]?.sizes?.[0]?.originalPrice ||
        0
    );
  };

  const formatPrice = (price) =>
    `₹${Number(price || 0).toLocaleString("en-IN", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;

  const subtotal = cartItems.reduce(
    (sum, item) =>
      sum + getCartItemPrice(item) * item.quantity,
    0
  );

  const shipping = subtotal > 3000 ? 0 : 99;
  const tax = subtotal * 0.18;
  const total = subtotal + shipping + tax - discount;

  // FETCH AVAILABLE COUPONS
  useEffect(() => {
    const fetchCoupons = async () => {
      try {
        const res = await axios.get(`${API_URL}/coupons`);

        const today = new Date();

        const activeCoupons = (res.data.coupons || []).filter(
          (item) => {
            if (!item.isActive) return false;

            if (item.startDate && today < new Date(item.startDate)) {
              return false;
            }

            if (item.endDate && today > new Date(item.endDate)) {
              return false;
            }

            return true;
          }
        );

        setAvailableCoupons(activeCoupons);
      } catch (error) {
        console.log("Coupon Fetch Error:", error);
      }
    };

    fetchCoupons();
  }, []);

  // FETCH SAVED ADDRESSES
  useEffect(() => {
    const fetchSavedAddresses = async () => {
      let savedCustomer = null;

      try {
        savedCustomer = JSON.parse(
          localStorage.getItem("customer") || "null"
        );
      } catch (error) {
        console.error("Customer parse error:", error);
      }

      if (!savedCustomer?._id) {
        setSavedAddresses([]);
        setUseManualAddress(true);
        return;
      }

      try {
        setAddressesLoading(true);

        const response = await axios.get(
          `${API_URL}/addresses/${savedCustomer._id}`
        );

        const receivedAddresses = Array.isArray(
          response.data?.addresses
        )
          ? response.data.addresses
          : [];

        setSavedAddresses(receivedAddresses);

        const defaultAddress =
          receivedAddresses.find((item) => item.isDefault) ||
          receivedAddresses[0];

        if (defaultAddress) {
          setSelectedAddressId(defaultAddress._id);
          setSelectedAddress(defaultAddress);

          setCustomerName(defaultAddress.fullName || "");
          setPhone(defaultAddress.phone || "");

          setAddress(
            [defaultAddress.house, defaultAddress.area]
              .filter(Boolean)
              .join(", ")
          );

          setCity(defaultAddress.city || "");
          setState(defaultAddress.state || "");
          setPincode(defaultAddress.pincode || "");

          setUseManualAddress(false);
        } else {
          setUseManualAddress(true);
        }
      } catch (error) {
        console.error(
          "Address fetch error:",
          error.response?.data || error.message
        );

        setSavedAddresses([]);
        setUseManualAddress(true);
      } finally {
        setAddressesLoading(false);
      }
    };

    fetchSavedAddresses();
  }, []);

  // APPLY COUPON
  const applyCoupon = async () => {
    if (!coupon) {
      alert("Select coupon code");
      return;
    }

    if (subtotal <= 0) {
      alert("Cart is empty");
      return;
    }

    try {
      setCouponLoading(true);

      const res = await axios.post(
        `${API_URL}/coupons/apply`,
        {
          code: coupon,
          subtotal,
        }
      );

      setDiscount(res.data.discount || 0);
      setAppliedCoupon(res.data.couponCode);

      alert("Coupon Applied Successfully");
    } catch (error) {
      console.log(error);

      setDiscount(0);
      setAppliedCoupon("");

      alert(
        error.response?.data?.message || "Invalid Coupon"
      );
    } finally {
      setCouponLoading(false);
    }
  };

  const removeCoupon = () => {
    setCoupon("");
    setAppliedCoupon("");
    setDiscount(0);
  };

  // REMOVE CART ITEM
  const handleRemoveFromCart = async (item) => {
    let customer = null;

    try {
      customer = JSON.parse(
        localStorage.getItem("customer") || "null"
      );
    } catch (error) {
      console.error("Customer parse error:", error);
    }

    try {
      if (customer?._id) {
        await axios.post(`${API_URL}/cart/remove`, {
          userId: customer._id,
          productId: item._id,
        });
      }

      removeFromCart(item._id);
      alert("Item removed from cart");
    } catch (error) {
      console.log(error);
      alert("Remove failed");
    }
  };

  // SELECT SAVED ADDRESS
  const selectSavedAddress = (addressId) => {
    setSelectedAddressId(addressId);

    const selectedAddress = savedAddresses.find(
      (item) => item._id === addressId
    );

    if (!selectedAddress) return;

    setSelectedAddress(selectedAddress);

    setCustomerName(selectedAddress.fullName || "");
    setPhone(selectedAddress.phone || "");

    setAddress(
      [selectedAddress.house, selectedAddress.area]
        .filter(Boolean)
        .join(", ")
    );

    setCity(selectedAddress.city || "");
    setState(selectedAddress.state || "");
    setPincode(selectedAddress.pincode || "");

    setUseManualAddress(false);
  };

  // PLACE ORDER
  const placeOrder = async () => {
    if (!customerName.trim()) {
      alert("Enter Name");
      return;
    }

    if (!/^[6-9]\d{9}$/.test(phone.trim())) {
      alert("Enter a valid 10-digit phone number");
      return;
    }

    if (!address.trim()) {
      alert("Enter House / Flat / Area");
      return;
    }

    if (!city.trim()) {
      alert("Enter City");
      return;
    }

    if (!state.trim()) {
      alert("Enter State");
      return;
    }

    if (!/^\d{6}$/.test(pincode.trim())) {
      alert("Enter a valid 6-digit pincode");
      return;
    }

    if (cartItems.length === 0) {
      alert("Cart Empty");
      return;
    }

    let savedCustomer = null;

    try {
      savedCustomer = JSON.parse(
        localStorage.getItem("customer") || "null"
      );
    } catch (error) {
      console.error("Invalid customer data:", error);
    }

    if (!savedCustomer?._id) {
      alert("Please log in again before placing the order.");
      navigate("/login");
      return;
    }

    try {
      const selectedSavedAddress = savedAddresses.find(
        (item) => item._id === selectedAddressId
      );

      const orderData = {
        customerId: savedCustomer._id,
        selectedAddressId: selectedAddressId || null,
        customerPhone: savedCustomer.phone || phone.trim(),
        customerName: customerName.trim(),
        email: savedCustomer.email || "",
        phone: phone.trim(),

        address: {
          house: address.trim(),
          city: city.trim(),
          state: state.trim(),
          pincode: pincode.trim(),
          landmark: selectedSavedAddress?.landmark || "",
          area: selectedSavedAddress?.area || "",
          country: selectedSavedAddress?.country || "India",
          addressType: selectedSavedAddress?.addressType || "Home",
        },

        products: cartItems.map((item) => {
          const productId =
            item.productId ||
            item.product?._id ||
            item._id;

          const selectedSize =
            typeof item.selectedSize === "object"
              ? item.selectedSize?.size
              : item.selectedSize;

          const selectedColor =
            typeof item.selectedColor === "object"
              ? item.selectedColor?.colorName
              : item.selectedColor;

          const productImage =
            item.image ||
            item.images?.[0] ||
            item.colors?.[0]?.images?.[0] ||
            "";

          return {
            productId,
            name: item.title || item.name || "Product",
            image: productImage,
            price: getCartItemPrice(item),
            originalPrice: getCartItemOriginalPrice(item),
            quantity: Number(item.quantity || 1),
            size: selectedSize || "",
            color: selectedColor || "",
          };
        }),

        subtotal: Number(subtotal.toFixed(2)),
        shipping: Number(shipping.toFixed(2)),
        tax: Number(tax.toFixed(2)),
        discount: Number(discount.toFixed(2)),
        couponCode: appliedCoupon || "",
        total: Number(total.toFixed(2)),

        paymentMethod: "COD",
        paymentStatus: "Pending",
        orderStatus: "Pending",
      };

      console.log("Order payload:", orderData);

      const response = await axios.post(
        `${API_URL}/orders/create`,
        orderData
      );

      alert(
        response.data.message || "Order Placed Successfully"
      );

      clearCart();
      removeCoupon();

      navigate("/current-orders");
    } catch (error) {
      console.error(
        "Place order error:",
        error.response?.data || error.message
      );

      alert(
        error.response?.data?.message ||
          "Failed To Place Order"
      );
    }
  };

  return (
    <div className="min-h-screen bg-[#f3f4f6] text-[#171717]">
      <Navbar variant="page" />

      {/* PAGE HEADING */}
      <section className="px-4 sm:px-6 lg:px-8 pt-5 sm:pt-8">
        <div className="max-w-[1600px] mx-auto">
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Shopping Cart
          </h1>

          <p className="text-xs sm:text-sm text-gray-500 mt-1">
            Manage your selected products
          </p>
        </div>
      </section>

      {/* CART AND SUMMARY */}
      <main className="max-w-[1600px] mx-auto px-3 sm:px-6 lg:px-8 py-5 sm:py-7">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-5 items-start">

          {/* LEFT CART PANEL */}
          <section className="lg:col-span-2 bg-white rounded-xl sm:rounded-2xl shadow-sm border border-gray-100 min-h-[300px]">

            {cartItems.length === 0 ? (
              <div className="min-h-[300px] sm:min-h-[420px] flex flex-col items-center justify-center text-center px-5 py-12">
                <FaShoppingCart className="text-4xl sm:text-6xl text-gray-400 mb-4" />

                <h2 className="text-lg sm:text-2xl font-bold">
                  Cart is Empty
                </h2>

                <p className="text-xs sm:text-sm text-gray-500 mt-2">
                  Add products to continue shopping
                </p>

                <Link
                  to="/"
                  className="mt-6 inline-flex items-center justify-center bg-black text-white px-7 py-3 rounded-full text-xs sm:text-sm font-semibold hover:bg-gray-800 transition"
                >
                  Explore Products
                </Link>
              </div>
            ) : (
              <div className="p-4 sm:p-6">
                <div className="flex items-center justify-between border-b pb-4 mb-2">
                  <h2 className="text-lg sm:text-xl font-bold">
                    Your Products
                  </h2>

                  <span className="text-xs text-gray-500">
                    {cartItems.length} Items
                  </span>
                </div>

                <div className="divide-y divide-gray-100">
                  {cartItems.map((item) => {
                    const itemName = item.title || item.name;

                    const itemImage =
                      item.images?.[0] ||
                      item.image ||
                      item.colors?.[0]?.images?.[0];

                    const itemPrice = getCartItemPrice(item);

                    const itemOriginalPrice =
                      getCartItemOriginalPrice(item);

                    return (
                      <div
                        key={`${item._id}-${item.selectedSize || ""}-${item.selectedColor || ""}`}
                        className="py-5 flex gap-3 sm:gap-5 items-start sm:items-center"
                      >
                        <Link
                          to={`/product/${item._id}`}
                          className="w-20 h-24 sm:w-28 sm:h-32 bg-gray-100 rounded-lg overflow-hidden shrink-0"
                        >
                          <img
                            src={itemImage}
                            alt={itemName}
                            className="w-full h-full object-cover"
                          />
                        </Link>

                        <div className="flex-1 min-w-0">
                          <div className="flex justify-between gap-2">
                            <div className="min-w-0">
                              <Link
                                to={`/product/${item._id}`}
                                className="font-bold text-sm sm:text-lg hover:text-gray-500 transition line-clamp-2"
                              >
                                {itemName}
                              </Link>

                              <p className="text-xs text-gray-500 mt-1">
                                {item.category}
                              </p>

                              <p className="text-[11px] sm:text-xs text-gray-500 mt-2">
                                Color:{" "}
                                {typeof item.selectedColor === "object"
                                  ? item.selectedColor?.colorName
                                  : item.selectedColor || "N/A"}
                              </p>

                              <p className="text-[11px] sm:text-xs text-gray-500">
                                Size:{" "}
                                {typeof item.selectedSize === "object"
                                  ? item.selectedSize?.size
                                  : item.selectedSize || "N/A"}
                              </p>
                            </div>

                            <div className="text-right shrink-0">
                              <p className="font-bold text-sm sm:text-base">
                                {formatPrice(itemPrice * item.quantity)}
                              </p>

                              {itemOriginalPrice > itemPrice && (
                                <p className="text-[10px] sm:text-xs text-gray-400 line-through mt-1">
                                  {formatPrice(
                                    itemOriginalPrice * item.quantity
                                  )}
                                </p>
                              )}
                            </div>
                          </div>

                          <div className="flex items-center justify-between mt-4">
                            <div className="flex items-center border border-gray-200 rounded-md overflow-hidden">
                              <button
                                type="button"
                                onClick={() =>
                                  updateQuantity(item._id, "decrease")
                                }
                                className="w-8 h-8 flex items-center justify-center hover:bg-gray-100 transition"
                                aria-label="Decrease quantity"
                              >
                                <FaMinus size={9} />
                              </button>

                              <span className="w-8 text-center text-sm font-semibold">
                                {item.quantity}
                              </span>

                              <button
                                type="button"
                                onClick={() =>
                                  updateQuantity(item._id, "increase")
                                }
                                className="w-8 h-8 flex items-center justify-center hover:bg-gray-100 transition"
                                aria-label="Increase quantity"
                              >
                                <FaPlus size={9} />
                              </button>
                            </div>

                            <button
                              type="button"
                              onClick={() => handleRemoveFromCart(item)}
                              className="flex items-center gap-2 text-xs text-gray-500 hover:text-red-500 transition"
                            >
                              <FaTrash size={11} />
                              <span>Remove</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="border-t pt-5 mt-2">
                  <Link
                    to="/"
                    className="text-xs sm:text-sm font-semibold text-gray-600 hover:text-black transition"
                  >
                    ← Continue Shopping
                  </Link>
                </div>
              </div>
            )}
          </section>

          {/* RIGHT ORDER SUMMARY PANEL */}
          <aside className="bg-white rounded-xl sm:rounded-2xl shadow-sm border border-gray-100 p-4 sm:p-5 lg:sticky lg:top-24">

            <h2 className="text-lg sm:text-xl font-extrabold mb-5">
              Order Summary
            </h2>

            {/* PRICE DETAILS */}
            <div className="space-y-3 text-xs sm:text-sm">
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Subtotal</span>
                <span className="font-medium">
                  {formatPrice(subtotal)}
                </span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-gray-600">Shipping</span>
                <span className="font-medium">
                  {formatPrice(shipping)}
                </span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-gray-600">Tax (18%)</span>
                <span className="font-medium">
                  {formatPrice(tax)}
                </span>
              </div>

              <div className="flex justify-between items-center text-green-600">
                <span>
                  Discount{" "}
                  {appliedCoupon && `(${appliedCoupon})`}
                </span>
                <span>
                  -{formatPrice(discount)}
                </span>
              </div>
            </div>

            {/* COUPON */}
            <div className="mt-5">
              <div className="flex gap-2">
                <select
                  value={coupon}
                  onChange={(e) => setCoupon(e.target.value)}
                  className="min-w-0 flex-1 border border-gray-200 rounded-lg px-3 py-2.5 text-xs outline-none focus:border-gray-500 bg-white"
                >
                  <option value="">Select Coupon</option>

                  {availableCoupons.map((item) => (
                    <option key={item._id} value={item.code}>
                      {item.code} -{" "}
                      {item.discountType === "percent"
                        ? `${item.discountValue}% OFF`
                        : `₹${item.discountValue} OFF`}
                    </option>
                  ))}
                </select>

                <button
                  type="button"
                  onClick={applyCoupon}
                  disabled={couponLoading}
                  className="bg-black text-white px-4 sm:px-5 rounded-lg text-xs font-semibold hover:bg-gray-800 transition disabled:bg-gray-400"
                >
                  {couponLoading ? "..." : "Apply"}
                </button>
              </div>

              {availableCoupons.length === 0 && (
                <p className="text-[10px] text-gray-500 mt-2">
                  No active coupons available.
                </p>
              )}

              {appliedCoupon && (
                <button
                  type="button"
                  onClick={removeCoupon}
                  className="text-xs text-red-500 mt-2 hover:underline"
                >
                  Remove Coupon
                </button>
              )}
            </div>

            {/* DELIVERY ADDRESS */}
            <div className="border-t border-gray-200 mt-5 pt-4">
              <div className="flex items-center justify-between gap-2 mb-3">
                <div>
                  <div className="flex items-center gap-2">
                    <FaMapMarkerAlt className="text-gray-500" size={11} />
                    <h3 className="text-sm font-bold">
                      Delivery Address
                    </h3>
                  </div>

                  <p className="text-[10px] text-gray-500 mt-1">
                    Select a saved address or enter a new one.
                  </p>
                </div>

                <Link
                  to="/addresses"
                  className="text-[10px] font-semibold text-[#7c3aed] hover:underline shrink-0"
                >
                  Manage Addresses
                </Link>
              </div>

              {addressesLoading ? (
                <div className="border rounded-lg p-5 text-center">
                  <div className="w-7 h-7 mx-auto border-4 border-gray-200 border-t-black rounded-full animate-spin" />

                  <p className="text-xs text-gray-500 mt-2">
                    Loading addresses...
                  </p>
                </div>
              ) : savedAddresses.length > 0 ? (
                <div className="space-y-2">
                  {savedAddresses.map((savedAddress) => (
                    <label
                      key={savedAddress._id}
                      className={`block border rounded-lg p-3 cursor-pointer transition ${
                        selectedAddressId === savedAddress._id
                          ? "border-black bg-gray-50"
                          : "border-gray-200 hover:border-gray-400"
                      }`}
                    >
                      <div className="flex gap-2">
                        <input
                          type="radio"
                          name="savedAddress"
                          value={savedAddress._id}
                          checked={
                            selectedAddressId === savedAddress._id
                          }
                          onChange={() =>
                            selectSavedAddress(savedAddress._id)
                          }
                          className="mt-1 accent-black"
                        />

                        <div className="flex-1 min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <p className="text-xs font-bold">
                              {savedAddress.fullName}
                            </p>

                            <span className="text-[9px] bg-gray-100 px-2 py-1 rounded">
                              {savedAddress.addressType}
                            </span>

                            {savedAddress.isDefault && (
                              <span className="text-[9px] text-green-700">
                                Default
                              </span>
                            )}
                          </div>

                          <p className="text-[10px] text-gray-600 mt-2 leading-4">
                            {savedAddress.house}
                            {savedAddress.area
                              ? `, ${savedAddress.area}`
                              : ""}
                          </p>

                          {savedAddress.landmark && (
                            <p className="text-[10px] text-gray-600">
                              Landmark: {savedAddress.landmark}
                            </p>
                          )}

                          <p className="text-[10px] text-gray-600">
                            {savedAddress.city}, {savedAddress.state} -{" "}
                            {savedAddress.pincode}
                          </p>

                          <p className="text-[10px] text-gray-600">
                            Phone: {savedAddress.phone}
                          </p>
                        </div>
                      </div>
                    </label>
                  ))}

                  <button
                    type="button"
                    onClick={() => {
                      setUseManualAddress(true);
                      setSelectedAddressId("");
                      setCustomerName("");
                      setPhone("");
                      setAddress("");
                      setCity("");
                      setState("");
                      setPincode("");
                    }}
                    className="w-full border border-dashed border-gray-300 rounded-lg py-2.5 text-xs font-semibold text-gray-600 hover:border-black hover:text-black transition"
                  >
                    + Enter a Different Address
                  </button>
                </div>
              ) : (
                <div className="border border-dashed border-gray-300 rounded-lg p-4 text-center">
                  <p className="text-xs font-semibold">
                    No saved address found
                  </p>

                  <Link
                    to="/addresses"
                    className="inline-block mt-2 text-xs font-semibold text-[#7c3aed] hover:underline"
                  >
                    Add Address
                  </Link>
                </div>
              )}

              {/* MANUAL ADDRESS FORM */}
              {useManualAddress && (
                <div className="space-y-2.5 mt-4 border-t border-gray-100 pt-4">
                  <div className="flex justify-between items-center gap-2">
                    <h4 className="text-xs font-bold">
                      New Delivery Address
                    </h4>

                    {savedAddresses.length > 0 && (
                      <button
                        type="button"
                        onClick={() => {
                          const defaultAddress =
                            savedAddresses.find(
                              (item) => item.isDefault
                            ) || savedAddresses[0];

                          if (defaultAddress) {
                            selectSavedAddress(defaultAddress._id);
                          }
                        }}
                        className="text-[10px] text-[#7c3aed] font-semibold hover:underline"
                      >
                        Use Saved Address
                      </button>
                    )}
                  </div>

                  <input
                    type="text"
                    placeholder="Full Name"
                    value={customerName}
                    onChange={(event) =>
                      setCustomerName(event.target.value)
                    }
                    className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-xs outline-none focus:border-gray-500"
                  />

                  <input
                    type="text"
                    placeholder="Phone Number"
                    value={phone}
                    onChange={(event) =>
                      setPhone(
                        event.target.value
                          .replace(/\D/g, "")
                          .slice(0, 10)
                      )
                    }
                    maxLength={10}
                    className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-xs outline-none focus:border-gray-500"
                  />

                  <input
                    type="text"
                    placeholder="House / Flat / Area"
                    value={address}
                    onChange={(event) =>
                      setAddress(event.target.value)
                    }
                    className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-xs outline-none focus:border-gray-500"
                  />

                  <input
                    type="text"
                    placeholder="City"
                    value={city}
                    onChange={(event) =>
                      setCity(event.target.value)
                    }
                    className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-xs outline-none focus:border-gray-500"
                  />

                  <input
                    type="text"
                    placeholder="State"
                    value={state}
                    onChange={(event) =>
                      setState(event.target.value)
                    }
                    className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-xs outline-none focus:border-gray-500"
                  />

                  <input
                    type="text"
                    placeholder="Pincode"
                    value={pincode}
                    onChange={(event) =>
                      setPincode(
                        event.target.value
                          .replace(/\D/g, "")
                          .slice(0, 6)
                      )
                    }
                    maxLength={6}
                    className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-xs outline-none focus:border-gray-500"
                  />
                </div>
              )}
            </div>

            {/* TOTAL */}
            <div className="border-t border-gray-200 mt-5 pt-4 flex justify-between items-center">
              <span className="text-lg font-extrabold">
                Total
              </span>

              <span className="text-lg font-extrabold">
                {formatPrice(total)}
              </span>
            </div>

            {/* CHECKOUT BUTTON */}
            <button
              type="button"
              onClick={() => navigate("/checkout")}
              className="w-full mt-4 bg-black text-white py-3 rounded-lg text-xs sm:text-sm font-semibold hover:bg-gray-800 transition"
            >
              Proceed to Checkout
            </button>
          </aside>
        </div>
      </main>
    </div>
  );
}
