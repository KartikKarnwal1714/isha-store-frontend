
import { useEffect, useState } from "react";
import api from "../api/client";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../api/AuthContext";

import {
  FaArrowLeft,
  FaFileInvoice,
  FaRedo,
  FaTruck,
  FaMoneyBillWave,
  FaMapMarkerAlt,
  FaCalendarAlt,
  FaCopy,
  FaExternalLinkAlt,
  FaShoppingBag,
  FaUndo,
  FaStar,
  FaCheck,
  FaBoxOpen,
  FaReceipt,
} from "react-icons/fa";

export default function PreviousOrders() {
  const navigate = useNavigate();
  const { customer, loading: authLoading } = useAuth();

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchOrders = async () => {
    if (!customer?._id) {
      setLoading(false);
      setError("");
      setOrders([]);
      return;
    }

    try {
      setLoading(true);
      setError("");

      const response = await api.get(
        `/orders/my-orders/${customer._id}`
      );

      const receivedOrders = response.data?.orders || [];

      const previousOrders = receivedOrders.filter((order) =>
        ["Delivered", "Cancelled", "Returned"].includes(
          order.orderStatus
        )
      );

      setOrders(previousOrders);
    } catch (requestError) {
      console.error("Previous orders error:", requestError);

      setOrders([]);

      setError(
        requestError.response?.data?.message ||
          "Previous orders could not be loaded."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (authLoading) return;

    if (customer?._id) {
      fetchOrders();
    } else {
      setLoading(false);
      setOrders([]);
    }
  }, [customer, authLoading]);

  const getShortOrderId = (orderId) => {
    return String(orderId || "").slice(-8).toUpperCase();
  };

  const formatDate = (date) => {
    if (!date) return "Not Available";

    return new Date(date).toLocaleString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const getProductImage = (item) => {
    return (
      item.image ||
      item.productImage ||
      item.images?.[0] ||
      "https://via.placeholder.com/300x300?text=No+Image"
    );
  };

  const copyTrackingNumber = async (tracking) => {
    if (!tracking) return;

    try {
      await navigator.clipboard.writeText(tracking);
      alert("Tracking ID copied");
    } catch {
      alert("Unable to copy tracking ID");
    }
  };

  const getStatusClass = (status) => {
    switch (status) {
      case "Delivered":
        return "bg-[#e9ebdf] text-[#4f6244]";

      case "Cancelled":
        return "bg-[#f6e8e3] text-[#a66b4f]";

      case "Returned":
        return "bg-[#eeede9] text-[#77766f]";

      default:
        return "bg-[#f1efe9] text-[#77704f]";
    }
  };

  const getCustomer = () => {
    try {
      return JSON.parse(
        localStorage.getItem("customer") || "null"
      );
    } catch {
      return null;
    }
  };

  const downloadInvoice = async (orderId) => {
    const currentCustomer = getCustomer();

    if (!currentCustomer?._id) {
      setError("Please log in to download the invoice.");
      return;
    }

    try {
      setError("");

      const response = await api.get(
        `/orders/${orderId}/invoice`,
        {
          params: {
            customerId: currentCustomer._id,
          },
          responseType: "blob",
        }
      );

      const pdfBlob = new Blob([response.data], {
        type: "application/pdf",
      });

      const downloadUrl = window.URL.createObjectURL(pdfBlob);
      const downloadLink = document.createElement("a");

      downloadLink.href = downloadUrl;
      downloadLink.download = `Invoice-${getShortOrderId(
        orderId
      )}.pdf`;

      document.body.appendChild(downloadLink);
      downloadLink.click();
      downloadLink.remove();

      window.URL.revokeObjectURL(downloadUrl);
    } catch (requestError) {
      console.error("Invoice download error:", requestError);
      setError("Invoice could not be downloaded.");
    }
  };

  if (authLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#faf9f6]">
        <div className="text-center">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-2 border-[#e4e1da] border-t-[#5e6450]" />
          <p className="mt-4 text-sm text-[#77766f]">
            Checking your account...
          </p>
        </div>
      </div>
    );
  }

  if (!customer) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#faf9f6] px-5 py-12">
        <div className="w-full max-w-xl rounded-3xl border border-[#e4e1da] bg-white p-8 text-center shadow-sm sm:p-12">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#f1efe9] text-3xl text-[#5e6450]">
            <FaBoxOpen />
          </div>

          <h1 className="mt-6 font-serif text-3xl text-[#30362c] sm:text-4xl">
            Login Required
          </h1>

          <p className="mt-4 text-sm leading-7 text-[#77766f]">
            Please log in to view your completed, returned and
            cancelled orders.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="rounded-full border border-[#e4e1da] px-7 py-3 text-xs font-semibold uppercase tracking-wider text-[#5e6450] transition hover:bg-[#f1efe9]"
            >
              Go Back
            </button>

            <Link
              to="/login"
              className="rounded-full bg-[#30362c] px-7 py-3 text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-[#5e6450]"
            >
              Login
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#faf9f6]">
      {/* Page Header */}
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12">

        <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#e4e1da] bg-white text-[#5e6450] transition hover:bg-[#30362c] hover:text-white"
              aria-label="Go back"
            >
              <FaArrowLeft />
            </button>

            <div>
              <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#a66b4f]">
                Your Shopping History
              </p>

              <h1 className="font-serif text-3xl text-[#30362c] sm:text-5xl">
                Previous Orders
              </h1>

              <p className="mt-2 text-xs text-[#77766f]">
                Completed, returned and cancelled orders
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={fetchOrders}
            disabled={loading}
            className="flex items-center justify-center gap-3 self-start rounded-full border border-[#e4e1da] bg-white px-6 py-3 text-xs font-semibold uppercase tracking-wider text-[#5e6450] transition hover:bg-[#30362c] hover:text-white disabled:opacity-50 sm:self-center"
          >
            <FaRedo className={loading ? "animate-spin" : ""} />
            Refresh
          </button>
        </div>

        {/* Summary */}
        <div className="mb-8 flex flex-wrap items-center gap-3 rounded-2xl border border-[#e4e1da] bg-white p-5">
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#e9ebdf] text-[#5e6450]">
            <FaReceipt />
          </div>

          <div>
            <p className="text-xs font-semibold text-[#30362c]">
              Your Order History
            </p>
            <p className="mt-1 text-[11px] text-[#77766f]">
              {orders.length}{" "}
              {orders.length === 1 ? "previous order" : "previous orders"}
            </p>
          </div>
        </div>

        {/* Error */}
        {error && (
          <div className="mb-6 rounded-2xl border border-[#e8d8ce] bg-[#fbf5f1] p-4 text-sm text-[#a66b4f]">
            {error}
          </div>
        )}

        {/* Loading */}
        {loading ? (
          <div className="rounded-3xl border border-[#e4e1da] bg-white py-20 text-center">
            <div className="mx-auto h-10 w-10 animate-spin rounded-full border-2 border-[#e4e1da] border-t-[#5e6450]" />

            <p className="mt-5 text-sm text-[#77766f]">
              Loading your previous orders...
            </p>
          </div>
        ) : orders.length === 0 ? (
          /* Empty State */
          <div className="rounded-3xl border border-[#e4e1da] bg-white px-5 py-16 text-center shadow-sm">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#f1efe9] text-3xl text-[#5e6450]">
              <FaShoppingBag />
            </div>

            <h2 className="mt-6 font-serif text-3xl text-[#30362c]">
              No Previous Orders
            </h2>

            <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-[#77766f]">
              Your completed, returned and cancelled orders
              will appear here.
            </p>

            <Link
              to="/"
              className="mt-7 inline-flex items-center gap-3 rounded-full bg-[#30362c] px-8 py-4 text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-[#5e6450]"
            >
              <FaShoppingBag />
              Explore Collection
            </Link>
          </div>
        ) : (
          /* Previous Orders */
          <div className="space-y-7">
            {orders.map((order) => (
              <article
                key={order._id}
                className="overflow-hidden rounded-3xl border border-[#e4e1da] bg-white shadow-sm transition hover:shadow-md"
              >
                {/* Order Header */}
                <div className="flex flex-col justify-between gap-5 bg-[#f1efe9] p-5 sm:flex-row sm:items-center sm:px-7 sm:py-6">
                  <div>
                    <div className="flex flex-wrap items-center gap-3">
                      <h2 className="font-serif text-xl text-[#30362c] sm:text-2xl">
                        Order #{getShortOrderId(order._id)}
                      </h2>

                      <span
                        className={`rounded-full px-4 py-2 text-[10px] font-semibold uppercase tracking-wider ${getStatusClass(
                          order.orderStatus
                        )}`}
                      >
                        {order.orderStatus}
                      </span>
                    </div>

                    <p className="mt-3 flex items-center gap-2 text-xs text-[#77766f]">
                      <FaCalendarAlt className="text-[#a66b4f]" />
                      Ordered on {formatDate(order.createdAt)}
                    </p>
                  </div>

                  <div className="sm:text-right">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#929087]">
                      Total Amount
                    </p>

                    <p className="mt-1 font-serif text-2xl font-semibold text-[#30362c] sm:text-3xl">
                      ₹{Number(order.total || 0).toLocaleString("en-IN")}
                    </p>
                  </div>
                </div>

                {/* Products */}
                <div className="p-5 sm:p-7">
                  <div className="mb-5 flex items-center gap-2">
                    <FaShoppingBag className="text-[#a66b4f]" />

                    <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#30362c]">
                      Purchased Items
                    </h3>
                  </div>

                  <div className="space-y-4">
                    {(order.products || []).map((item, index) => (
                      <div
                        key={index}
                        className="flex flex-col gap-4 rounded-2xl border border-[#e4e1da] p-3 sm:flex-row sm:items-center sm:gap-5 sm:p-4"
                      >
                        <img
                          src={getProductImage(item)}
                          alt={item.name || "Product"}
                          className="h-28 w-24 shrink-0 rounded-xl bg-[#f1efe9] object-cover"
                        />

                        <div className="min-w-0 flex-1">
                          <h4 className="font-serif text-lg text-[#30362c]">
                            {item.name}
                          </h4>

                          <p className="mt-2 text-xs text-[#77766f]">
                            {item.color || "Default"} <span className="mx-2 text-[#c8cbb8]">|</span>
                            {item.size || "Free Size"} <span className="mx-2 text-[#c8cbb8]">|</span>
                            Qty {item.quantity}
                          </p>

                          <p className="mt-3 text-[10px] font-semibold uppercase tracking-wider text-[#929087]">
                            Sold by ISHA STORE
                          </p>
                        </div>

                        <p className="font-serif text-xl font-semibold text-[#30362c] sm:text-right">
                          ₹{Number(item.price || 0).toLocaleString("en-IN")}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Order Information */}
                <div className="border-t border-[#e4e1da] bg-[#f8f7f3] p-5 sm:p-7">
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    <div className="flex items-start gap-3">
                      <FaMoneyBillWave className="mt-1 text-[#5e6450]" />
                      <div className="min-w-0">
                        <p className="text-[10px] uppercase tracking-wider text-[#929087]">
                          Payment
                        </p>
                        <p className="mt-1 break-words text-sm font-semibold text-[#30362c]">
                          {order.paymentStatus || "Not Available"}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <FaTruck className="mt-1 text-[#5e6450]" />
                      <div className="min-w-0">
                        <p className="text-[10px] uppercase tracking-wider text-[#929087]">
                          Courier
                        </p>
                        <p className="mt-1 break-words text-sm font-semibold text-[#30362c]">
                          {order.courierCompany || "Not Assigned"}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <FaCalendarAlt className="mt-1 text-[#5e6450]" />
                      <div className="min-w-0">
                        <p className="text-[10px] uppercase tracking-wider text-[#929087]">
                          Delivered On
                        </p>
                        <p className="mt-1 text-sm font-semibold text-[#30362c]">
                          {formatDate(order.deliveredAt)}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <FaMapMarkerAlt className="mt-1 text-[#5e6450]" />
                      <div className="min-w-0">
                        <p className="text-[10px] uppercase tracking-wider text-[#929087]">
                          Tracking ID
                        </p>

                        <div className="mt-1 flex items-center gap-2">
                          <p className="break-all text-sm font-semibold text-[#30362c]">
                            {order.trackingNumber || "--"}
                          </p>

                          {order.trackingNumber && (
                            <button
                              type="button"
                              onClick={() =>
                                copyTrackingNumber(order.trackingNumber)
                              }
                              aria-label="Copy tracking number"
                              className="shrink-0 text-[#5e6450] transition hover:text-[#a66b4f]"
                            >
                              <FaCopy />
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Price Details */}
                <div className="border-t border-[#e4e1da] p-5 sm:p-7">
                  <h3 className="mb-5 font-serif text-xl text-[#30362c]">
                    Price Details
                  </h3>

                  <div className="max-w-md space-y-4">
                    <div className="flex justify-between gap-4 text-sm">
                      <span className="text-[#77766f]">Subtotal</span>
                      <span className="font-medium text-[#30362c]">
                        ₹{Number(
                          order.subtotal || order.total || 0
                        ).toLocaleString("en-IN")}
                      </span>
                    </div>

                    <div className="flex justify-between gap-4 text-sm">
                      <span className="text-[#77766f]">Discount</span>
                      <span className="font-medium text-[#5e6450]">
                        - ₹{Number(order.discount || 0).toLocaleString("en-IN")}
                      </span>
                    </div>

                    <div className="flex justify-between gap-4 text-sm">
                      <span className="text-[#77766f]">Coupon Discount</span>
                      <span className="font-medium text-[#5e6450]">
                        - ₹{Number(
                          order.discount ?? order.couponDiscount ?? 0
                        ).toLocaleString("en-IN")}
                      </span>
                    </div>

                    <div className="flex justify-between gap-4 text-sm">
                      <span className="text-[#77766f]">Shipping Charge</span>
                      <span className="font-medium text-[#30362c]">
                        ₹{Number(
                          order.shipping ?? order.shippingCharge ?? 0
                        ).toLocaleString("en-IN")}
                      </span>
                    </div>

                    {Number(order.tax || 0) > 0 && (
                      <div className="flex justify-between gap-4 text-sm">
                        <span className="text-[#77766f]">GST (original order)</span>
                        <span className="font-medium text-[#30362c]">
                          ₹{Number(order.tax).toLocaleString("en-IN")}
                        </span>
                      </div>
                    )}

                    <div className="border-t border-[#e4e1da] pt-4">
                      <div className="flex justify-between gap-4">
                        <span className="font-serif text-lg text-[#30362c]">
                          Grand Total
                        </span>

                        <span className="font-serif text-xl font-semibold text-[#5e6450]">
                          ₹{Number(
                            order.total || 0
                          ).toLocaleString("en-IN")}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Customer Details */}
                <div className="border-t border-[#e4e1da] bg-[#f8f7f3] p-5 sm:p-7">
                  <h3 className="mb-5 font-serif text-xl text-[#30362c]">
                    Customer Details
                  </h3>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <p className="text-[10px] uppercase tracking-wider text-[#929087]">
                        Customer Name
                      </p>
                      <p className="mt-1 text-sm font-semibold text-[#30362c]">
                        {order.customerName || "Not Available"}
                      </p>
                    </div>

                    <div>
                      <p className="text-[10px] uppercase tracking-wider text-[#929087]">
                        Phone Number
                      </p>
                      <p className="mt-1 text-sm font-semibold text-[#30362c]">
                        {order.phone || "Not Available"}
                      </p>
                    </div>

                    <div>
                      <p className="text-[10px] uppercase tracking-wider text-[#929087]">
                        Email
                      </p>
                      <p className="mt-1 break-all text-sm font-semibold text-[#30362c]">
                        {order.email || "Not Available"}
                      </p>
                    </div>

                    <div>
                      <p className="text-[10px] uppercase tracking-wider text-[#929087]">
                        Payment Method
                      </p>
                      <p className="mt-1 text-sm font-semibold text-[#30362c]">
                        {order.paymentMethod || "Not Available"}
                      </p>
                    </div>

                    <div className="sm:col-span-2">
                      <p className="text-[10px] uppercase tracking-wider text-[#929087]">
                        Shipping Address
                      </p>
                      <p className="mt-1 text-sm font-semibold leading-6 text-[#30362c]">
                        {order.address || "Not Available"}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-wrap gap-3 border-t border-[#e4e1da] p-5 sm:p-7">
                  <button
                    type="button"
                    className="flex items-center gap-2 rounded-full bg-[#30362c] px-5 py-3 text-[10px] font-semibold uppercase tracking-wider text-white transition hover:bg-[#5e6450]"
                  >
                    <FaShoppingBag />
                    Buy Again
                  </button>

                  <button
                    type="button"
                    onClick={() => downloadInvoice(order._id)}
                    className="flex items-center gap-2 rounded-full border border-[#e4e1da] px-5 py-3 text-[10px] font-semibold uppercase tracking-wider text-[#5e6450] transition hover:bg-[#f1efe9]"
                  >
                    <FaFileInvoice />
                    Invoice
                  </button>

                  {order.orderStatus === "Delivered" && (
                    <button
                      type="button"
                      className="flex items-center gap-2 rounded-full border border-[#d8cba6] px-5 py-3 text-[10px] font-semibold uppercase tracking-wider text-[#8b7540] transition hover:bg-[#f5f0e3]"
                    >
                      <FaStar />
                      Write Review
                    </button>
                  )}

                  {order.orderStatus === "Delivered" && (
                    <button
                      type="button"
                      className="flex items-center gap-2 rounded-full border border-[#e8d8ce] px-5 py-3 text-[10px] font-semibold uppercase tracking-wider text-[#a66b4f] transition hover:bg-[#fbf5f1]"
                    >
                      <FaUndo />
                      Return
                    </button>
                  )}

                  {order.trackingUrl && (
                    <a
                      href={order.trackingUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 rounded-full border border-[#d8e0e3] px-5 py-3 text-[10px] font-semibold uppercase tracking-wider text-[#526879] transition hover:bg-[#edf1f2]"
                    >
                      <FaExternalLinkAlt />
                      Track Shipment
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}

        <div className="mt-10 text-center">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#5e6450] transition hover:text-[#a66b4f]"
          >
            <FaCheck />
            Continue Shopping
          </Link>
        </div>
      </main>
    </div>
  );
}
