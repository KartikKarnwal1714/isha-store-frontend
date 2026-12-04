
import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

import {
  FaBoxOpen,
  FaShoppingBag,
  FaArrowRight,
  FaCalendarAlt,
  FaReceipt,
  FaTruck,
  FaCheckCircle,
} from "react-icons/fa";

import Navbar from "../components/Navbar";
import { API_URL } from "../utils/apiUrl";

export default function MyOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const customer =
    JSON.parse(localStorage.getItem("customer")) || null;

  const fetchMyOrders = async () => {
    if (!customer?._id) {
      setLoading(false);
      return;
    }

    try {
      const res = await axios.get(
        `${API_URL}/orders/my-orders/${customer._id}`
      );

      setOrders(res.data.orders || []);
    } catch (error) {
      console.log(error);
      setOrders([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMyOrders();
  }, []);

  const formatDate = (date) => {
    if (!date) return "Date unavailable";

    return new Date(date).toLocaleString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const getStatusStyle = (status) => {
    const normalized = String(status || "").toLowerCase();

    if (normalized.includes("deliver")) {
      return "bg-[#e9ebdf] text-[#4f6244]";
    }

    if (
      normalized.includes("cancel") ||
      normalized.includes("return") ||
      normalized.includes("fail")
    ) {
      return "bg-[#f6e8e3] text-[#a66b4f]";
    }

    if (
      normalized.includes("ship") ||
      normalized.includes("out for delivery")
    ) {
      return "bg-[#e9edf0] text-[#526879]";
    }

    return "bg-[#f1efe9] text-[#77704f]";
  };

  if (!customer) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#faf9f6] px-5 text-center">
        <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-[#e9ebdf] text-3xl text-[#5e6450]">
          <FaBoxOpen />
        </div>

        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#a66b4f]">
          Welcome Back
        </p>

        <h1 className="font-serif text-3xl text-[#30362c] sm:text-4xl">
          Login to View Your Orders
        </h1>

        <p className="mt-4 max-w-md text-sm leading-7 text-[#77766f]">
          Sign in to your account to view your purchases and
          keep track of your orders.
        </p>

        <Link
          to="/login"
          className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#30362c] px-8 py-4 text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-[#5e6450]"
        >
          Login to Continue
          <FaArrowRight />
        </Link>

        <Link
          to="/"
          className="mt-5 text-xs font-medium text-[#77766f] transition hover:text-[#30362c]"
        >
          Back to Home
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#faf9f6]">
      <Navbar variant="page" />

      {/* Page Header */}
      <section className="mx-auto max-w-7xl px-4 pb-8 pt-10 sm:px-6 sm:pt-14">
        <div className="relative overflow-hidden rounded-3xl bg-[#30362c] px-6 py-10 sm:px-10 sm:py-14">
          <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full border border-white/10" />
          <div className="absolute -right-4 -top-8 h-44 w-44 rounded-full border border-white/10" />

          <div className="relative z-10">
            <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.3em] text-[#c8cbb8] sm:text-xs">
              Your Shopping Journey
            </p>

            <h1 className="font-serif text-4xl text-[#faf9f6] sm:text-5xl lg:text-6xl">
              My Orders
            </h1>

            <p className="mt-4 text-sm text-[#deded4]">
              Your purchases, all in one place.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3 text-xs text-[#deded4]">
              <span className="flex items-center gap-2">
                <FaReceipt className="text-[#c8cbb8]" />
                {orders.length}{" "}
                {orders.length === 1 ? "Order" : "Orders"}
              </span>

              <span className="text-white/30">|</span>

              <span>{customer.phone}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Orders Content */}
      <main className="mx-auto max-w-7xl px-4 pb-16 sm:px-6">
        <div className="mb-7 flex items-center justify-between gap-4">
          <div>
            <h2 className="font-serif text-2xl text-[#30362c] sm:text-3xl">
              Order History
            </h2>
            <p className="mt-2 text-xs text-[#929087]">
              View your order details and status
            </p>
          </div>

          <Link
            to="/"
            className="hidden items-center gap-2 text-xs font-semibold text-[#5e6450] transition hover:text-[#30362c] sm:flex"
          >
            Continue Shopping
            <FaArrowRight />
          </Link>
        </div>

        {/* Loading */}
        {loading ? (
          <div className="rounded-3xl border border-[#e4e1da] bg-white py-20 text-center">
            <div className="mx-auto h-10 w-10 animate-spin rounded-full border-2 border-[#e4e1da] border-t-[#5e6450]" />

            <p className="mt-5 text-sm text-[#77766f]">
              Loading your orders...
            </p>
          </div>
        ) : orders.length === 0 ? (
          /* Empty Orders */
          <div className="rounded-3xl border border-[#e4e1da] bg-white px-5 py-16 text-center shadow-sm">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#f1efe9] text-3xl text-[#5e6450]">
              <FaShoppingBag />
            </div>

            <h2 className="mt-6 font-serif text-3xl text-[#30362c]">
              No Orders Yet
            </h2>

            <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-[#77766f]">
              You haven't placed any orders yet. Explore our
              collections and find something you love.
            </p>

            <Link
              to="/"
              className="mt-7 inline-flex items-center gap-3 rounded-full bg-[#30362c] px-8 py-4 text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-[#5e6450]"
            >
              Start Shopping
              <FaArrowRight />
            </Link>
          </div>
        ) : (
          /* Order List */
          <div className="space-y-6">
            {orders.map((order) => (
              <article
                key={order._id}
                className="overflow-hidden rounded-3xl border border-[#e4e1da] bg-white shadow-sm transition hover:shadow-md"
              >
                {/* Order Header */}
                <div className="flex flex-col justify-between gap-5 border-b border-[#e4e1da] bg-[#f8f7f3] p-5 sm:flex-row sm:items-center sm:px-7 sm:py-6">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#929087]">
                      Order Reference
                    </p>

                    <h3 className="mt-2 font-serif text-xl text-[#30362c] sm:text-2xl">
                      #{order._id.slice(-6).toUpperCase()}
                    </h3>

                    <p className="mt-2 flex items-center gap-2 text-xs text-[#77766f]">
                      <FaCalendarAlt className="text-[#a66b4f]" />
                      {formatDate(order.createdAt)}
                    </p>
                  </div>

                  <div className="sm:text-right">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#929087]">
                      Order Total
                    </p>

                    <p className="mt-1 font-serif text-2xl font-semibold text-[#30362c]">
                      ₹{Number(order.total || 0).toFixed(2)}
                    </p>

                    <span
                      className={`mt-3 inline-flex items-center gap-2 rounded-full px-4 py-2 text-[10px] font-semibold uppercase tracking-wider ${getStatusStyle(
                        order.orderStatus
                      )}`}
                    >
                      <FaCheckCircle />
                      {order.orderStatus || "Pending"}
                    </span>
                  </div>
                </div>

                {/* Products */}
                <div className="p-5 sm:p-7">
                  <div className="mb-5 flex items-center gap-2">
                    <FaShoppingBag className="text-sm text-[#a66b4f]" />

                    <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#30362c]">
                      Items in This Order
                    </h4>
                  </div>

                  <div className="space-y-4">
                    {(order.products || []).map((item, index) => (
                      <div
                        key={item._id || index}
                        className="flex gap-3 rounded-2xl border border-[#e4e1da] bg-white p-3 sm:gap-5 sm:p-4"
                      >
                        <div className="h-24 w-20 shrink-0 overflow-hidden rounded-xl bg-[#f1efe9] sm:h-28 sm:w-24">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="h-full w-full object-cover"
                          />
                        </div>

                        <div className="flex min-w-0 flex-1 flex-col justify-center">
                          <h5 className="line-clamp-2 font-serif text-sm text-[#30362c] sm:text-lg">
                            {item.name}
                          </h5>

                          <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-[10px] text-[#77766f] sm:text-xs">
                            {item.size && (
                              <span>Size: {item.size}</span>
                            )}

                            {item.color && (
                              <span>Colour: {item.color}</span>
                            )}
                          </div>

                          <p className="mt-2 text-[10px] text-[#929087] sm:text-xs">
                            Quantity: {item.quantity}
                          </p>
                        </div>

                        <div className="flex shrink-0 items-center">
                          <p className="text-sm font-semibold text-[#30362c] sm:text-base">
                            ₹{Number(item.price || 0).toFixed(2)}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Delivery Status */}
                  <div className="mt-6 flex flex-col gap-3 rounded-2xl bg-[#f1efe9] p-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#5e6450]">
                        <FaTruck />
                      </div>

                      <div>
                        <p className="text-xs font-semibold text-[#30362c]">
                          Order Status
                        </p>

                        <p className="mt-1 text-[10px] text-[#77766f]">
                          Stay updated on your purchase
                        </p>
                      </div>
                    </div>

                    <span
                      className={`w-fit rounded-full px-4 py-2 text-[10px] font-semibold uppercase tracking-wider ${getStatusStyle(
                        order.orderStatus
                      )}`}
                    >
                      {order.orderStatus || "Pending"}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        <div className="mt-8 text-center sm:hidden">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#5e6450]"
          >
            Continue Shopping
            <FaArrowRight />
          </Link>
        </div>
      </main>
    </div>
  );
}
