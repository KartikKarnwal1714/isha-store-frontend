
import { useEffect, useMemo, useState } from "react";
import api from "../api/client";
import { useNavigate } from "react-router-dom";
import {
  FaArrowLeft,
  FaBox,
  FaCheck,
  FaClock,
  FaExclamationTriangle,
  FaFileInvoice,
  FaRedo,
  FaShippingFast,
  FaTimes,
  FaTruck,
  FaClipboardCheck,
  FaCog,
  FaCopy,
  FaExternalLinkAlt,
} from "react-icons/fa";

const NORMAL_ORDER_STEPS = [
  "Pending",
  "Confirmed",
  "Processing",
  "Packed",
  "Shipped",
  "Out for Delivery",
  "Delivered",
];

const RETURN_STEPS = [
  "Return Requested",
  "Return Approved",
  "Returned",
];

const CANCELLABLE_STATUSES = [
  "Pending",
  "Confirmed",
  "Processing",
];

const RETURN_REASONS = [
  "Damaged product",
  "Wrong product received",
  "Wrong size",
  "Product quality issue",
  "Product different from description",
  "No longer needed",
  "Other",
];

const CANCELLATION_REASONS = [
  "Ordered by mistake",
  "Wrong size selected",
  "Wrong address entered",
  "Found a better price",
  "Delivery is taking too long",
  "No longer needed",
  "Other",
];

const formatAmount = (value) =>
  Number(value || 0).toLocaleString("en-IN");

export default function CurrentOrder() {
  const navigate = useNavigate();

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pageError, setPageError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const [expandedOrderId, setExpandedOrderId] = useState(null);

  const [actionOrder, setActionOrder] = useState(null);
  const [actionType, setActionType] = useState("");

  const [reason, setReason] = useState("");
  const [description, setDescription] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const customer = useMemo(() => {
    try {
      return JSON.parse(localStorage.getItem("customer") || "null");
    } catch {
      return null;
    }
  }, []);

  // FETCH ORDERS

  const fetchOrders = async () => {
    if (!customer?._id) {
      setLoading(false);
      setPageError("Please log in to view your current orders.");
      return;
    }

    try {
      setLoading(true);
      setPageError("");

      const response = await api.get(
        `/orders/my-orders/${customer._id}`
      );

      const receivedOrders =
        response.data.orders || response.data || [];

      const visibleOrders = receivedOrders.filter(
        (order) =>
          order.orderStatus !== "Cancelled" &&
          order.orderStatus !== "Returned"
      );

      visibleOrders.sort(
        (first, second) =>
          new Date(second.createdAt) - new Date(first.createdAt)
      );

      setOrders(visibleOrders);
    } catch (error) {
      console.error(
        "Current orders fetch error:",
        error.response?.data || error.message
      );

      setOrders([]);

      setPageError(
        error.response?.data?.message ||
          "Current orders could not be loaded."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  // HELPERS

  const getShortOrderId = (orderId) =>
    String(orderId || "").slice(-8).toUpperCase();

  const formatDate = (dateValue) => {
    if (!dateValue) return "Not available";

    return new Date(dateValue).toLocaleString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const getProductImage = (item) =>
    item.image ||
    item.productImage ||
    item.images?.[0] ||
    "https://via.placeholder.com/300x300?text=No+Image";

  const downloadInvoice = async (orderId) => {
    if (!customer?._id) {
      setPageError("Please log in to download the invoice.");
      return;
    }

    try {
      setPageError("");

      const response = await api.get(
        `/orders/${orderId}/invoice`,
        {
          params: {
            customerId: customer._id,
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
      downloadLink.download = `Invoice-${getShortOrderId(orderId)}.pdf`;

      document.body.appendChild(downloadLink);
      downloadLink.click();
      downloadLink.remove();

      window.URL.revokeObjectURL(downloadUrl);
    } catch (error) {
      console.error("Invoice download error:", error);

      setPageError(
        error.response?.data?.message ||
          "Invoice could not be downloaded."
      );
    }
  };

  const canCancelOrder = (order) =>
    CANCELLABLE_STATUSES.includes(order.orderStatus);

  const canReturnOrder = (order) => {
    if (
      order.orderStatus !== "Delivered" ||
      order.returnRequested
    ) {
      return false;
    }

    const deliveredDate = order.deliveredAt || order.updatedAt;

    if (!deliveredDate) return false;

    const deadline = new Date(deliveredDate);
    deadline.setDate(deadline.getDate() + 7);

    return new Date() <= deadline;
  };

  const getStatusClass = (status) => {
    const statusClasses = {
      Pending: "bg-[#f5edda] text-[#94733c]",
      Confirmed: "bg-[#e9eee5] text-[#53684b]",
      Processing: "bg-[#eeece5] text-[#70684e]",
      Packed: "bg-[#eee8df] text-[#86694f]",
      Shipped: "bg-[#e6efed] text-[#4c7168]",
      "Out for Delivery": "bg-[#f5e9df] text-[#a66b4f]",
      Delivered: "bg-[#e8eee5] text-[#53684b]",
      Cancelled: "bg-[#f4e7e4] text-[#a45e52]",
      "Return Requested": "bg-[#f5e9df] text-[#a66b4f]",
      "Return Approved": "bg-[#e6efed] text-[#4c7168]",
      "Return Rejected": "bg-[#f4e7e4] text-[#a45e52]",
      Returned: "bg-[#eeece5] text-[#70684e]",
    };

    return (
      statusClasses[status] ||
      "bg-[#f1efe9] text-[#77766f]"
    );
  };

  const getCurrentStepIndex = (status) =>
    NORMAL_ORDER_STEPS.indexOf(status);

  const getProgressPercentage = (status) => {
    const index = NORMAL_ORDER_STEPS.indexOf(status);

    if (index < 0) return 0;

    return Math.round(
      ((index + 1) / NORMAL_ORDER_STEPS.length) * 100
    );
  };

  const isNormalStepCompleted = (orderStatus, stepIndex) =>
    getCurrentStepIndex(orderStatus) >= stepIndex;

  const isReturnStepCompleted = (orderStatus, stepIndex) =>
    RETURN_STEPS.indexOf(orderStatus) >= stepIndex;

  // MODAL CONTROLS

  const openActionModal = (order, type) => {
    setActionOrder(order);
    setActionType(type);
    setReason("");
    setDescription("");
    setPageError("");
    setSuccessMessage("");
  };

  const closeActionModal = () => {
    if (submitting) return;

    setActionOrder(null);
    setActionType("");
    setReason("");
    setDescription("");
  };

  // CANCEL ORDER

  const submitCancellation = async () => {
    if (!actionOrder?._id) return;

    if (!reason.trim()) {
      setPageError("Please select a cancellation reason.");
      return;
    }

    try {
      setSubmitting(true);
      setPageError("");
      setSuccessMessage("");

      const finalReason =
        reason === "Other" && description.trim()
          ? description.trim()
          : reason.trim();

      await api.put(`/orders/cancel/${actionOrder._id}`, {
        customerId: customer._id,
        reason: finalReason,
      });

      closeActionModal();

      setSuccessMessage(
        "Your order has been cancelled successfully."
      );

      await fetchOrders();
    } catch (error) {
      console.error(
        "Cancel order error:",
        error.response?.data || error.message
      );

      setPageError(
        error.response?.data?.message ||
          "The order could not be cancelled."
      );
    } finally {
      setSubmitting(false);
    }
  };

  // REQUEST RETURN

  const submitReturnRequest = async () => {
    if (!actionOrder?._id) return;

    if (!reason.trim()) {
      setPageError("Please select a return reason.");
      return;
    }

    try {
      setSubmitting(true);
      setPageError("");
      setSuccessMessage("");

      await api.put(
        `/orders/return-request/${actionOrder._id}`,
        {
          customerId: customer._id,
          reason,
          description,
        }
      );

      closeActionModal();

      setSuccessMessage(
        "Your return request has been submitted."
      );

      await fetchOrders();
    } catch (error) {
      console.error(
        "Return request error:",
        error.response?.data || error.message
      );

      setPageError(
        error.response?.data?.message ||
          "The return request could not be submitted."
      );
    } finally {
      setSubmitting(false);
    }
  };

  // TRACKING HELPERS

  const getTrackingIcon = (status) => {
    switch (status) {
      case "Pending":
        return <FaClock size={13} />;
      case "Confirmed":
        return <FaClipboardCheck size={13} />;
      case "Processing":
        return <FaCog size={13} />;
      case "Packed":
        return <FaBox size={13} />;
      case "Shipped":
        return <FaTruck size={13} />;
      case "Out for Delivery":
        return <FaShippingFast size={13} />;
      case "Delivered":
        return <FaCheck size={13} />;
      default:
        return <FaClock size={13} />;
    }
  };

  const copyTrackingNumber = async (trackingNumber) => {
    if (!trackingNumber) return;

    try {
      await navigator.clipboard.writeText(trackingNumber);
      alert("Tracking ID copied.");
    } catch {
      alert("Unable to copy Tracking ID.");
    }
  };

  const getCourierLogo = (courier) => {
    if (!courier) return null;

    const name = courier.toLowerCase();

    if (name.includes("delhivery"))
      return "https://upload.wikimedia.org/wikipedia/commons/8/89/Delhivery_logo.png";

    if (name.includes("bluedart"))
      return "https://upload.wikimedia.org/wikipedia/commons/7/72/Blue_Dart_logo.svg";

    if (name.includes("dtdc"))
      return "https://upload.wikimedia.org/wikipedia/en/7/75/DTDC_logo.png";

    if (name.includes("ekart"))
      return "https://upload.wikimedia.org/wikipedia/commons/6/6c/Ekart_logo.png";

    return null;
  };

  // NORMAL TIMELINE

  const renderNormalTimeline = (order) => (
    <div className="mt-8">
      <h3 className="font-serif text-2xl text-[#30362c] mb-6">
        Order Tracking
      </h3>

      <div className="relative">
        {NORMAL_ORDER_STEPS.map((step, index) => {
          const completed = isNormalStepCompleted(
            order.orderStatus,
            index
          );

          const active = order.orderStatus === step;

          const historyEntry = order.statusHistory?.find(
            (history) => history.status === step
          );

          return (
            <div
              key={step}
              className="relative flex gap-4 pb-8 last:pb-0"
            >
              {index < NORMAL_ORDER_STEPS.length - 1 && (
                <div
                  className={`absolute left-[17px] top-9 w-[2px] h-full ${
                    completed
                      ? "bg-[#5e6450]"
                      : "bg-[#e4e1da]"
                  }`}
                />
              )}

              <div
                className={`relative z-10 w-9 h-9 rounded-full flex items-center justify-center shrink-0 ${
                  completed
                    ? "bg-[#5e6450] text-white"
                    : "bg-[#f1efe9] text-[#aaa79e]"
                } ${
                  active
                    ? "ring-4 ring-[#e9eee5]"
                    : ""
                }`}
              >
                {completed ? (
                  getTrackingIcon(step)
                ) : (
                  <FaClock size={12} />
                )}
              </div>

              <div className="pt-1">
                <p
                  className={`font-semibold ${
                    active
                      ? "text-[#5e6450]"
                      : completed
                      ? "text-[#30362c]"
                      : "text-[#aaa79e]"
                  }`}
                >
                  {step}
                </p>

                {historyEntry && (
                  <>
                    <p className="text-sm text-[#77766f] mt-1">
                      {historyEntry.message}
                    </p>

                    <p className="text-xs text-[#aaa79e] mt-1">
                      {formatDate(historyEntry.date)}
                    </p>
                  </>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );

  // RETURN TIMELINE

  const renderReturnTimeline = (order) => {
    if (
      !order.returnRequested &&
      !RETURN_STEPS.includes(order.orderStatus) &&
      order.orderStatus !== "Return Rejected"
    ) {
      return null;
    }

    return (
      <div className="mt-8 border-t border-[#e4e1da] pt-8">
        <h3 className="font-serif text-2xl text-[#30362c] mb-6">
          Return Tracking
        </h3>

        {order.orderStatus === "Return Rejected" ? (
          <div className="bg-[#f4e7e4] border border-[#e7cbc5] text-[#a45e52] rounded-2xl p-5">
            <div className="flex items-center gap-3">
              <FaExclamationTriangle />
              <h4 className="font-semibold">
                Return request rejected
              </h4>
            </div>

            {order.returnAdminNote && (
              <p className="mt-3 text-sm">
                {order.returnAdminNote}
              </p>
            )}
          </div>
        ) : (
          <div className="relative">
            {RETURN_STEPS.map((step, index) => {
              const completed = isReturnStepCompleted(
                order.orderStatus,
                index
              );

              const active = order.orderStatus === step;

              const historyEntry = order.statusHistory?.find(
                (history) => history.status === step
              );

              return (
                <div
                  key={step}
                  className="relative flex gap-4 pb-8 last:pb-0"
                >
                  {index < RETURN_STEPS.length - 1 && (
                    <div
                      className={`absolute left-[17px] top-9 w-[2px] h-full ${
                        completed
                          ? "bg-[#5e6450]"
                          : "bg-[#e4e1da]"
                      }`}
                    />
                  )}

                  <div
                    className={`relative z-10 w-9 h-9 rounded-full flex items-center justify-center shrink-0 ${
                      completed
                        ? "bg-[#5e6450] text-white"
                        : "bg-[#f1efe9] text-[#aaa79e]"
                    } ${
                      active
                        ? "ring-4 ring-[#e9eee5]"
                        : ""
                    }`}
                  >
                    {completed ? (
                      <FaCheck size={13} />
                    ) : (
                      <FaClock size={12} />
                    )}
                  </div>

                  <div className="pt-1">
                    <p
                      className={`font-semibold ${
                        active
                          ? "text-[#5e6450]"
                          : completed
                          ? "text-[#30362c]"
                          : "text-[#aaa79e]"
                      }`}
                    >
                      {step}
                    </p>

                    {historyEntry && (
                      <>
                        <p className="text-sm text-[#77766f] mt-1">
                          {historyEntry.message}
                        </p>

                        <p className="text-xs text-[#aaa79e] mt-1">
                          {formatDate(historyEntry.date)}
                        </p>
                      </>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    );
  };

  // PAGE UI

  return (
    <div className="min-h-screen bg-[#faf9f6] px-4 sm:px-6 md:px-8 py-8 md:py-12">
      <div className="max-w-7xl mx-auto">

        {/* PAGE HEADER */}

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 mb-9">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="w-11 h-11 bg-white border border-[#e4e1da] rounded-full flex items-center justify-center text-[#30362c] hover:bg-[#30362c] hover:text-white transition"
            >
              <FaArrowLeft />
            </button>

            <div>
              <p className="text-[10px] uppercase tracking-[0.25em] text-[#a66b4f] font-semibold mb-1">
                OGY Store
              </p>

              <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#30362c]">
                Current Orders
              </h1>

              <p className="text-sm text-[#77766f] mt-2">
                Track, cancel or return your orders.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={fetchOrders}
            disabled={loading}
            className="flex items-center justify-center gap-2 bg-white border border-[#e4e1da] text-[#30362c] px-5 py-3 rounded-full text-sm font-semibold hover:bg-[#30362c] hover:text-white transition disabled:opacity-50"
          >
            <FaRedo className={loading ? "animate-spin" : ""} />
            Refresh Orders
          </button>
        </div>

        {/* SUCCESS */}

        {successMessage && (
          <div className="bg-[#e9eee5] border border-[#d7e0d0] text-[#53684b] rounded-2xl p-5 mb-6 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <FaCheck />
              <p className="font-semibold text-sm">
                {successMessage}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setSuccessMessage("")}
            >
              <FaTimes />
            </button>
          </div>
        )}

        {/* ERROR */}

        {pageError && (
          <div className="bg-[#f4e7e4] border border-[#e7cbc5] text-[#a45e52] rounded-2xl p-5 mb-6 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <FaExclamationTriangle />
              <p className="font-semibold text-sm">
                {pageError}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setPageError("")}
            >
              <FaTimes />
            </button>
          </div>
        )}

        {/* LOADING */}

        {loading ? (
          <div className="bg-white border border-[#e4e1da] rounded-3xl p-16 text-center">
            <div className="w-12 h-12 border-2 border-[#e4e1da] border-t-[#5e6450] rounded-full animate-spin mx-auto" />

            <h2 className="font-serif text-2xl text-[#30362c] mt-5">
              Loading your orders...
            </h2>

            <p className="text-sm text-[#8a887f] mt-2">
              Please wait while we fetch your latest orders.
            </p>
          </div>
        ) : orders.length === 0 ? (
          <div className="bg-white border border-[#e4e1da] rounded-3xl p-10 md:p-16 text-center">
            <div className="w-20 h-20 rounded-full bg-[#f1efe9] flex items-center justify-center mx-auto">
              <FaBox className="text-3xl text-[#8a887f]" />
            </div>

            <h2 className="font-serif text-3xl text-[#30362c] mt-6">
              No Current Orders
            </h2>

            <p className="text-sm text-[#77766f] mt-3 max-w-md mx-auto">
              Your active and return-eligible orders will appear here.
            </p>

            <button
              type="button"
              onClick={() => navigate("/")}
              className="mt-7 bg-[#30362c] text-white px-8 py-3 rounded-full text-sm font-semibold hover:bg-[#5e6450] transition"
            >
              Continue Shopping
            </button>
          </div>
        ) : (
          <div className="space-y-7">
            {orders.map((order) => {
              const isExpanded = expandedOrderId === order._id;

              return (
                <div
                  key={order._id}
                  className="bg-white rounded-2xl sm:rounded-3xl border border-[#e4e1da] overflow-hidden shadow-sm"
                >
                  {/* ORDER HEADER */}

                  <div className="p-5 sm:p-7 bg-[#f1efe9]/60">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div>
                        <div className="flex items-center gap-3 flex-wrap">
                          <h2 className="font-serif text-xl sm:text-2xl text-[#30362c]">
                            Order #{getShortOrderId(order._id)}
                          </h2>

                          <span
                            className={`px-3 py-1 rounded-full text-[10px] uppercase tracking-wider font-semibold ${getStatusClass(
                              order.orderStatus
                            )}`}
                          >
                            {order.orderStatus}
                          </span>
                        </div>

                        <p className="text-xs sm:text-sm text-[#77766f] mt-2">
                          Ordered on {formatDate(order.createdAt)}
                        </p>
                      </div>

                      <div className="sm:text-right">
                        <p className="text-xs uppercase tracking-wider text-[#8a887f]">
                          Total Amount
                        </p>

                        <h3 className="font-serif text-3xl text-[#30362c] mt-1">
                          ₹{formatAmount(order.total)}
                        </h3>
                      </div>
                    </div>
                  </div>

                  {/* PRODUCTS */}

                  {(order.products || []).map((item, index) => (
                    <div
                      key={index}
                      className="p-5 sm:p-7 border-t border-[#e4e1da] flex flex-col sm:flex-row gap-5"
                    >
                      <img
                        src={getProductImage(item)}
                        alt={item.name || "Order product"}
                        className="w-24 h-28 sm:w-28 sm:h-32 rounded-xl object-cover bg-[#f1efe9]"
                      />

                      <div className="flex-1">
                        <h3 className="font-serif text-xl text-[#30362c]">
                          {item.name}
                        </h3>

                        <div className="flex flex-wrap gap-2 text-xs text-[#77766f] mt-2">
                          <span>{item.color || "Default"}</span>
                          <span>•</span>
                          <span>{item.size || "Free Size"}</span>
                          <span>•</span>
                          <span>Qty {item.quantity}</span>
                        </div>

                        <p className="text-xs text-[#8a887f] mt-3">
                          Sold by ISHA STORE
                        </p>

                        <p className="font-serif text-xl text-[#30362c] mt-3">
                          ₹{formatAmount(item.price)}
                        </p>
                      </div>
                    </div>
                  ))}

                  {/* SHIPMENT SUMMARY */}

                  <div className="px-5 sm:px-7 py-5 border-t border-[#e4e1da]">
                    <h3 className="font-serif text-xl text-[#30362c] mb-5">
                      Shipment Details
                    </h3>

                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
                      <div>
                        <p className="text-[10px] uppercase tracking-wider text-[#8a887f]">
                          Payment
                        </p>
                        <p className="text-sm font-semibold text-[#30362c] mt-1">
                          {order.paymentStatus}
                        </p>
                      </div>

                      <div>
                        <p className="text-[10px] uppercase tracking-wider text-[#8a887f]">
                          Courier
                        </p>
                        <p className="text-sm font-semibold text-[#30362c] mt-1">
                          {order.courierCompany || "Not Assigned"}
                        </p>
                      </div>

                      <div>
                        <p className="text-[10px] uppercase tracking-wider text-[#8a887f]">
                          Tracking ID
                        </p>
                        <p className="text-sm font-semibold text-[#30362c] mt-1 break-all">
                          {order.trackingNumber || "-"}
                        </p>
                      </div>

                      <div>
                        <p className="text-[10px] uppercase tracking-wider text-[#8a887f]">
                          Expected Delivery
                        </p>
                        <p className="text-sm font-semibold text-[#30362c] mt-1">
                          {order.estimatedDelivery
                            ? formatDate(order.estimatedDelivery)
                            : "Not Available"}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* PROGRESS */}

                  <div className="px-4 sm:px-7 py-6 bg-[#faf9f6] border-t border-[#e4e1da]">
                    <div className="flex justify-between items-center mb-3">
                      <h3 className="text-sm font-semibold text-[#30362c]">
                        Order Progress
                      </h3>

                      <span className="text-xs text-[#5e6450] font-semibold">
                        {getProgressPercentage(order.orderStatus)}%
                      </span>
                    </div>

                    <div className="w-full h-1.5 bg-[#e4e1da] rounded-full overflow-hidden mb-5">
                      <div
                        className="h-full bg-[#5e6450] rounded-full transition-all duration-500"
                        style={{
                          width: `${getProgressPercentage(
                            order.orderStatus
                          )}%`,
                        }}
                      />
                    </div>

                    <div className="flex justify-between gap-1">
                      {NORMAL_ORDER_STEPS.map((step, index) => {
                        const active =
                          index <= getCurrentStepIndex(order.orderStatus);

                        return (
                          <div
                            key={step}
                            className="flex flex-col items-center flex-1 min-w-0"
                          >
                            <div
                              className={`w-7 h-7 rounded-full flex items-center justify-center text-[10px] ${
                                active
                                  ? "bg-[#5e6450] text-white"
                                  : "bg-[#e4e1da] text-[#8a887f]"
                              }`}
                            >
                              {active ? (
                                <FaCheck />
                              ) : (
                                index + 1
                              )}
                            </div>

                            <span className="text-[8px] sm:text-[10px] text-[#77766f] text-center mt-2 leading-tight">
                              {step}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* ACTIONS */}

                  <div className="p-5 sm:px-7 border-t border-[#e4e1da] flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedOrderId(
                          isExpanded ? null : order._id
                        )
                      }
                      className="flex items-center gap-2 bg-[#30362c] text-white px-5 py-3 rounded-full text-xs font-semibold hover:bg-[#5e6450] transition"
                    >
                      <FaBox />
                      {isExpanded ? "Hide Details" : "View Details"}
                    </button>

                    <button
                      type="button"
                      onClick={() => downloadInvoice(order._id)}
                      className="flex items-center gap-2 border border-[#e4e1da] text-[#30362c] px-5 py-3 rounded-full text-xs font-semibold hover:bg-[#f1efe9] transition"
                    >
                      <FaFileInvoice />
                      Invoice
                    </button>

                    {canCancelOrder(order) && (
                      <button
                        type="button"
                        onClick={() => openActionModal(order, "cancel")}
                        className="border border-[#d9b7af] text-[#a45e52] px-5 py-3 rounded-full text-xs font-semibold hover:bg-[#f4e7e4] transition"
                      >
                        Cancel Order
                      </button>
                    )}

                    {canReturnOrder(order) && (
                      <button
                        type="button"
                        onClick={() => openActionModal(order, "return")}
                        className="border border-[#dfc3ae] text-[#a66b4f] px-5 py-3 rounded-full text-xs font-semibold hover:bg-[#f5e9df] transition"
                      >
                        Return
                      </button>
                    )}
                  </div>

                  {/* EXPANDED DETAILS */}

                  {isExpanded && (
                    <div className="p-5 sm:p-7 border-t border-[#e4e1da] space-y-6 bg-[#faf9f6]">
                      {order.courierCompany && (
                        <div className="bg-white border border-[#e4e1da] rounded-2xl p-5">
                          <div className="flex items-center justify-between mb-5">
                            <h3 className="font-serif text-xl text-[#30362c]">
                              Courier Information
                            </h3>

                            {getCourierLogo(order.courierCompany) && (
                              <img
                                src={getCourierLogo(order.courierCompany)}
                                alt={order.courierCompany}
                                className="h-8 object-contain"
                              />
                            )}
                          </div>

                          <div className="grid sm:grid-cols-2 gap-5 text-sm">
                            <div>
                              <span className="text-xs text-[#8a887f]">
                                Courier
                              </span>
                              <p className="font-semibold text-[#30362c] mt-1">
                                {order.courierCompany}
                              </p>
                            </div>

                            <div>
                              <span className="text-xs text-[#8a887f]">
                                Tracking ID
                              </span>

                              <div className="flex items-center gap-3 mt-1">
                                <p className="text-[#30362c] font-semibold break-all">
                                  {order.trackingNumber}
                                </p>

                                <button
                                  type="button"
                                  onClick={() =>
                                    copyTrackingNumber(order.trackingNumber)
                                  }
                                  className="text-[#5e6450] hover:text-[#a66b4f]"
                                  title="Copy Tracking ID"
                                >
                                  <FaCopy />
                                </button>
                              </div>
                            </div>

                            <div>
                              <span className="text-xs text-[#8a887f]">
                                Shipped On
                              </span>
                              <p className="text-[#30362c] font-semibold mt-1">
                                {formatDate(order.shippedAt)}
                              </p>
                            </div>

                            <div>
                              <span className="text-xs text-[#8a887f]">
                                Estimated Delivery
                              </span>
                              <p className="text-[#30362c] font-semibold mt-1">
                                {formatDate(order.estimatedDelivery)}
                              </p>
                            </div>
                          </div>

                          {order.trackingUrl && (
                            <a
                              href={order.trackingUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-2 mt-5 bg-[#30362c] text-white px-5 py-3 rounded-full text-xs font-semibold hover:bg-[#5e6450] transition"
                            >
                              <FaExternalLinkAlt />
                              Track on Courier Website
                            </a>
                          )}
                        </div>
                      )}

                      {/* PRICE DETAILS */}

                      <div className="bg-white border border-[#e4e1da] rounded-2xl p-5 sm:p-6">
                        <h3 className="font-serif text-xl text-[#30362c] mb-5">
                          Price Details
                        </h3>

                        <div className="space-y-4 text-sm">
                          <div className="flex justify-between gap-4">
                            <span className="text-[#77766f]">Subtotal</span>
                            <span className="text-[#30362c]">
                              ₹{formatAmount(order.subtotal || order.total)}
                            </span>
                          </div>

                          <div className="flex justify-between gap-4">
                            <span className="text-[#77766f]">Discount</span>
                            <span className="text-[#5e6450]">
                              - ₹{formatAmount(order.discount)}
                            </span>
                          </div>

                          <div className="flex justify-between gap-4">
                            <span className="text-[#77766f]">
                              Coupon Discount
                            </span>
                            <span className="text-[#5e6450]">
                              - ₹{formatAmount(order.discount ?? order.couponDiscount)}
                            </span>
                          </div>

                          <div className="flex justify-between gap-4">
                            <span className="text-[#77766f]">
                              Shipping Charges
                            </span>
                            <span className="text-[#30362c]">
                              ₹{formatAmount(order.shipping ?? order.shippingCharge)}
                            </span>
                          </div>

                          {Number(order.tax || 0) > 0 && (
                            <div className="flex justify-between gap-4">
                              <span className="text-[#77766f]">GST (original order)</span>
                              <span className="text-[#30362c]">
                                ₹{formatAmount(order.tax)}
                              </span>
                            </div>
                          )}

                          <div className="border-t border-[#e4e1da] pt-4 flex justify-between gap-4">
                            <span className="font-semibold text-[#30362c]">
                              Total Amount
                            </span>

                            <span className="font-serif text-xl text-[#30362c]">
                              ₹{formatAmount(order.total)}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* CUSTOMER DETAILS */}

                      <div className="bg-white border border-[#e4e1da] rounded-2xl p-5 sm:p-6">
                        <h3 className="font-serif text-xl text-[#30362c] mb-5">
                          Order Details
                        </h3>

                        <div className="grid sm:grid-cols-2 gap-5 text-sm">
                          <div>
                            <p className="text-xs text-[#8a887f]">
                              Customer Name
                            </p>
                            <p className="font-semibold text-[#30362c] mt-1">
                              {order.customerName}
                            </p>
                          </div>

                          <div>
                            <p className="text-xs text-[#8a887f]">
                              Mobile Number
                            </p>
                            <p className="font-semibold text-[#30362c] mt-1">
                              {order.phone}
                            </p>
                          </div>

                          <div>
                            <p className="text-xs text-[#8a887f]">
                              Email
                            </p>
                            <p className="font-semibold text-[#30362c] mt-1 break-all">
                              {order.email}
                            </p>
                          </div>

                          <div>
                            <p className="text-xs text-[#8a887f]">
                              Payment Method
                            </p>
                            <p className="font-semibold text-[#30362c] mt-1">
                              {order.paymentMethod}
                            </p>
                          </div>

                          <div>
                            <p className="text-xs text-[#8a887f]">
                              Payment Status
                            </p>
                            <p className="font-semibold text-[#30362c] mt-1">
                              {order.paymentStatus}
                            </p>
                          </div>

                          <div>
                            <p className="text-xs text-[#8a887f]">
                              Delivery Address
                            </p>

                            <p className="font-semibold text-[#30362c] mt-1 leading-6">
                              {order.address ? (
                                <>
                                  {order.address.house}
                                  <br />

                                  {order.address.landmark && (
                                    <>
                                      {order.address.landmark}
                                      <br />
                                    </>
                                  )}

                                  {order.address.city},{" "}
                                  {order.address.state}
                                  <br />

                                  PIN - {order.address.pincode}
                                </>
                              ) : (
                                "Not Available"
                              )}
                            </p>
                          </div>
                        </div>
                      </div>

                      {renderNormalTimeline(order)}
                      {renderReturnTimeline(order)}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* CANCEL / RETURN MODAL */}

      {actionOrder && (
        <div className="fixed inset-0 z-[100] bg-[#20241d]/60 flex items-center justify-center p-4">
          <div className="bg-[#faf9f6] w-full max-w-xl rounded-2xl sm:rounded-3xl p-6 md:p-8 shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between gap-5">
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#a66b4f] font-semibold mb-2">
                  OGY Store
                </p>

                <h2 className="font-serif text-2xl sm:text-3xl text-[#30362c]">
                  {actionType === "cancel"
                    ? "Cancel Order"
                    : "Request Return"}
                </h2>

                <p className="text-sm text-[#77766f] mt-2">
                  Order #{getShortOrderId(actionOrder._id)}
                </p>
              </div>

              <button
                type="button"
                onClick={closeActionModal}
                disabled={submitting}
                className="w-10 h-10 border border-[#e4e1da] rounded-full flex items-center justify-center text-[#30362c] hover:bg-[#f1efe9] disabled:opacity-50"
              >
                <FaTimes />
              </button>
            </div>

            <div className="mt-7">
              <label className="block text-sm font-semibold text-[#30362c] mb-2">
                {actionType === "cancel"
                  ? "Why are you cancelling this order?"
                  : "Why do you want to return this order?"}
              </label>

              <select
                value={reason}
                onChange={(event) => setReason(event.target.value)}
                className="w-full border border-[#e4e1da] bg-white rounded-xl px-4 py-3 text-sm text-[#30362c] outline-none focus:border-[#5e6450]"
              >
                <option value="">Select a reason</option>

                {(actionType === "cancel"
                  ? CANCELLATION_REASONS
                  : RETURN_REASONS
                ).map((reasonOption) => (
                  <option key={reasonOption} value={reasonOption}>
                    {reasonOption}
                  </option>
                ))}
              </select>
            </div>

            {(actionType === "return" || reason === "Other") && (
              <div className="mt-5">
                <label className="block text-sm font-semibold text-[#30362c] mb-2">
                  {actionType === "return"
                    ? "Additional details"
                    : "Please explain your reason"}
                </label>

                <textarea
                  rows="5"
                  value={description}
                  onChange={(event) => setDescription(event.target.value)}
                  placeholder={
                    actionType === "return"
                      ? "Describe the problem with the product..."
                      : "Write your cancellation reason..."
                  }
                  className="w-full border border-[#e4e1da] bg-white rounded-xl px-4 py-3 text-sm text-[#30362c] outline-none resize-none focus:border-[#5e6450]"
                />
              </div>
            )}

            {actionType === "cancel" && (
              <div className="mt-5 bg-[#f4e7e4] border border-[#e7cbc5] text-[#a45e52] rounded-2xl p-4 text-sm">
                Once cancelled, this order cannot be reactivated.
              </div>
            )}

            {actionType === "return" && (
              <div className="mt-5 bg-[#f5e9df] border border-[#dfc3ae] text-[#a66b4f] rounded-2xl p-4 text-sm">
                The admin will review your request before approving or rejecting the return.
              </div>
            )}

            <div className="mt-7 flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={closeActionModal}
                disabled={submitting}
                className="flex-1 border border-[#e4e1da] text-[#30362c] px-4 py-3 rounded-full text-sm font-semibold hover:bg-[#f1efe9] disabled:opacity-50"
              >
                Go Back
              </button>

              <button
                type="button"
                onClick={
                  actionType === "cancel"
                    ? submitCancellation
                    : submitReturnRequest
                }
                disabled={submitting || !reason.trim()}
                className={`flex-1 text-white px-4 py-3 rounded-full text-sm font-semibold disabled:opacity-50 disabled:cursor-not-allowed ${
                  actionType === "cancel"
                    ? "bg-[#a45e52] hover:bg-[#874b42]"
                    : "bg-[#a66b4f] hover:bg-[#89563f]"
                }`}
              >
                {submitting
                  ? "Submitting..."
                  : actionType === "cancel"
                  ? "Confirm Cancellation"
                  : "Submit Return Request"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
