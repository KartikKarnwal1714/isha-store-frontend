
import {
  FaArrowRight,
  FaLock,
  FaMapMarkerAlt,
  FaCreditCard,
} from "react-icons/fa";

import { useNavigate } from "react-router-dom";
import { useCart } from "../../CartContext";
import { useAuth } from "../../api/AuthContext";
import api from "../../api/client";
import { useState } from "react";

export default function PaymentSummary() {
  const loadRazorpay = () => {
    return new Promise((resolve) => {
      const script = document.createElement("script");

      script.src =
        "https://checkout.razorpay.com/v1/checkout.js";

      script.onload = () => {
        resolve(true);
      };

      script.onerror = () => {
        resolve(false);
      };

      document.body.appendChild(script);
    });
  };

  const navigate = useNavigate();

  const { customer } = useAuth();

  const [loading, setLoading] = useState(false);

  const {
    cartItems,
    subtotal,
    shipping,
    tax,
    discount,
    grandTotal,
    selectedAddress,
    paymentMethod,
    clearCheckout,
  } = useCart();

  const paymentName = {
    gpay: "Google Pay",
    phonepe: "PhonePe",
    paytm: "Paytm",
    bhim: "BHIM UPI",
    upiId: "UPI ID",
    "saved-card": "Saved Card",
    "new-card": "Credit / Debit Card",
    sbi: "State Bank of India",
    hdfc: "HDFC Bank",
    icici: "ICICI Bank",
    axis: "Axis Bank",
    kotak: "Kotak Bank",
    pnb: "Punjab National Bank",
    bob: "Bank of Baroda",
    canara: "Canara Bank",
    amazonpay: "Amazon Pay",
    mobikwik: "MobiKwik",
    freecharge: "Freecharge",
    giftcard: "Gift Card",
    cod: "Cash on Delivery",
  };

  const placeOrder = async () => {
    try {
      if (!customer) {
        alert("Please login first.");
        return;
      }

      if (!selectedAddress) {
        alert("Please select a delivery address.");
        return;
      }

      if (cartItems.length === 0) {
        alert("Your cart is empty.");
        return;
      }

      setLoading(true);

      const orderData = {
        customerId: customer._id,
        customerName: customer.name,
        customerPhone: customer.phone,
        email: customer.email || "",
        phone: customer.phone || "",

        address: {
          house: selectedAddress.house || "",
          city: selectedAddress.city || "",
          state: selectedAddress.state || "",
          pincode: selectedAddress.pincode || "",
          landmark: selectedAddress.landmark || "",
        },

        products: cartItems.map((item) => ({
          productId: item._id,
          name: item.name,
          image: item.image,
          price: item.price,
          originalPrice: item.originalPrice || item.price,
          quantity: item.quantity,
          size: item.selectedSize,
          color: item.selectedColor,
        })),

        subtotal,
        shipping,
        tax,
        discount,
        total: grandTotal,

        paymentMethod:
          paymentMethod === "cod"
            ? "COD"
            : "Online",

        paymentStatus:
          paymentMethod === "cod"
            ? "Pending"
            : "Paid",
      };

      const response = await api.post(
        "/orders/create",
        orderData
      );

      if (response.data.success) {
        clearCheckout();

        navigate("/payment-success", {
          state: {
            order: response.data.order,
          },
        });
      }
    } catch (error) {
      console.log(error);

      alert(
        error.response?.data?.message ||
          "Order could not be placed."
      );
    } finally {
      setLoading(false);
    }
  };

  const formatPrice = (value) =>
    Number(value || 0).toFixed(2);

  return (
    <div className="sticky top-24">
      <div className="overflow-hidden rounded-3xl border border-[#e4e1da] bg-white shadow-sm">

        {/* Header */}
        <div className="bg-[#30362c] p-6 text-white">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#c69a7d]">
            Almost yours
          </p>

          <h2 className="font-serif text-2xl sm:text-3xl">
            Payment Summary
          </h2>

          <p className="mt-2 text-sm text-white/65">
            Review your order before completing your purchase.
          </p>
        </div>

        <div className="p-5 sm:p-6">

          {/* Items */}
          <div className="mb-4 flex items-center justify-between text-sm">
            <span className="text-[#77766f]">
              Items ({cartItems.length})
            </span>

            <span className="font-medium text-[#30362c]">
              {cartItems.length}
            </span>
          </div>

          {/* Subtotal */}
          <div className="mb-4 flex justify-between text-sm">
            <span className="text-[#77766f]">
              Subtotal
            </span>

            <span className="font-medium text-[#30362c]">
              ₹{formatPrice(subtotal)}
            </span>
          </div>

          {/* Shipping */}
          <div className="mb-4 flex justify-between text-sm">
            <span className="text-[#77766f]">
              Shipping
            </span>

            <span className="font-medium text-[#5e6450]">
              {shipping === 0
                ? "FREE"
                : `₹${formatPrice(shipping)}`}
            </span>
          </div>

          {/* GST */}
          <div className="mb-4 flex justify-between text-sm">
            <span className="text-[#77766f]">
              GST
            </span>

            <span className="font-medium text-[#30362c]">
              ₹{formatPrice(tax)}
            </span>
          </div>

          {/* Discount */}
          <div className="mb-5 flex justify-between text-sm">
            <span className="text-[#77766f]">
              Discount
            </span>

            <span className="font-medium text-[#5e6450]">
              -₹{formatPrice(discount)}
            </span>
          </div>

          <div className="border-t border-dashed border-[#d8d5cc]" />

          {/* Grand Total */}
          <div className="flex items-center justify-between py-5">
            <div>
              <p className="font-semibold text-[#30362c]">
                Total Amount
              </p>

              <p className="mt-1 text-xs text-[#99968c]">
                Inclusive of applicable taxes
              </p>
            </div>

            <span className="font-serif text-3xl font-semibold text-[#30362c]">
              ₹{formatPrice(grandTotal)}
            </span>
          </div>

          {/* Delivery Address */}
          <div className="mt-3 rounded-2xl border border-[#e4e1da] bg-[#faf9f6] p-4">
            <div className="mb-3 flex items-center gap-2">
              <FaMapMarkerAlt className="text-[#a66b4f]" />

              <h3 className="text-sm font-semibold text-[#30362c]">
                Deliver To
              </h3>
            </div>

            {selectedAddress ? (
              <div className="space-y-1 text-sm leading-relaxed text-[#77766f]">
                <p className="font-semibold text-[#30362c]">
                  {selectedAddress.fullName}
                </p>

                <p>
                  {selectedAddress.house}
                  {selectedAddress.area &&
                    `, ${selectedAddress.area}`}
                </p>

                <p>
                  {selectedAddress.city},{" "}
                  {selectedAddress.state}
                </p>

                <p>{selectedAddress.pincode}</p>
              </div>
            ) : (
              <p className="text-sm text-[#a66b4f]">
                No address selected
              </p>
            )}
          </div>

          {/* Payment Method */}
          <div className="mt-4 rounded-2xl border border-[#e4e1da] bg-[#faf9f6] p-4">
            <div className="mb-3 flex items-center gap-2">
              <FaCreditCard className="text-[#5e6450]" />

              <h3 className="text-sm font-semibold text-[#30362c]">
                Payment Method
              </h3>
            </div>

            <p className="text-sm font-semibold text-[#30362c]">
              {paymentName[paymentMethod] || "Not Selected"}
            </p>
          </div>

          {/* Security */}
          <div className="mt-4 flex gap-3 rounded-2xl border border-[#dfe2d5] bg-[#f1f2eb] p-4">
            <FaLock className="mt-1 shrink-0 text-[#5e6450]" />

            <div>
              <h4 className="text-sm font-semibold text-[#30362c]">
                Secure Checkout
              </h4>

              <p className="mt-1 text-xs leading-relaxed text-[#77766f]">
                SSL Encrypted · PCI DSS Compliant
              </p>
            </div>
          </div>

          {/* Place Order Button */}
          <button
            disabled={
              loading ||
              !selectedAddress ||
              !paymentMethod ||
              cartItems.length === 0
            }
            className={`mt-7 flex w-full items-center justify-center gap-3 rounded-2xl py-4 text-sm font-semibold transition-all duration-300 ${
              loading ||
              !selectedAddress ||
              !paymentMethod ||
              cartItems.length === 0
                ? "cursor-not-allowed bg-[#e4e1da] text-[#99968c]"
                : "bg-[#30362c] text-white shadow-sm hover:bg-[#5e6450]"
            }`}
            onClick={placeOrder}
          >
            {loading
              ? "Placing Order..."
              : `Pay ₹${formatPrice(grandTotal)}`}

            {!loading && <FaArrowRight />}
          </button>

          <p className="mt-4 text-center text-xs leading-relaxed text-[#99968c]">
            By continuing, you agree to our order and payment terms.
          </p>
        </div>
      </div>
    </div>
  );
}
