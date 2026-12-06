
import { useEffect, useMemo, useState } from "react";

import {
  FaCheckCircle,
  FaRegStar,
  FaStar,
  FaThumbsDown,
  FaThumbsUp,
  FaUserCircle,
} from "react-icons/fa";

import api from "../api/client";

// ======================================================
// CUSTOMER DATA
// ======================================================

function getSavedCustomer() {
  try {
    return JSON.parse(
      localStorage.getItem("customer") || "null"
    );
  } catch (error) {
    console.error("Customer parse error:", error);
    return null;
  }
}

// ======================================================
// STAR DISPLAY AND INPUT
// ======================================================

function Stars({
  value = 0,
  onChange,
  size = 20,
}) {
  const normalizedValue = Math.max(
    0,
    Math.min(5, Number(value) || 0)
  );

  if (typeof onChange === "function") {
    return (
      <div
        className="flex items-center gap-2"
        aria-label={`${normalizedValue} out of 5 stars`}
      >
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            onClick={() => onChange(star)}
            className={`transition duration-200 hover:scale-125 ${
              star <= normalizedValue
                ? "text-[#b58b52]"
                : "text-[#d8d5cc] hover:text-[#b58b52]"
            }`}
            aria-label={`Give ${star} star${
              star === 1 ? "" : "s"
            }`}
          >
            {star <= normalizedValue ? (
              <FaStar size={size} />
            ) : (
              <FaRegStar size={size} />
            )}
          </button>
        ))}
      </div>
    );
  }

  return (
    <div
      className="flex items-center gap-1"
      aria-label={`${normalizedValue} out of 5 stars`}
    >
      {[1, 2, 3, 4, 5].map((star) => (
        <span
          key={star}
          className={
            star <= Math.round(normalizedValue)
              ? "text-[#b58b52]"
              : "text-[#d8d5cc]"
          }
        >
          {star <= Math.round(normalizedValue) ? (
            <FaStar size={size} />
          ) : (
            <FaRegStar size={size} />
          )}
        </span>
      ))}
    </div>
  );
}

// ======================================================
// REVIEW SECTION
// ======================================================

export default function ReviewSection({
  productId,
}) {
  const customer = useMemo(
    () => getSavedCustomer(),
    []
  );

  const [reviews, setReviews] = useState([]);

  const [summary, setSummary] = useState({
    averageRating: 0,
    totalReviews: 0,
    ratingDistribution: {
      1: 0,
      2: 0,
      3: 0,
      4: 0,
      5: 0,
    },
  });

  const [rating, setRating] = useState(5);
  const [title, setTitle] = useState("");
  const [comment, setComment] = useState("");

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [helpfulBusyId, setHelpfulBusyId] = useState("");

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // ======================================================
  // LOAD REVIEWS
  // ======================================================

  const loadReviews = async () => {
    if (!productId) {
      return;
    }

    try {
      setLoading(true);
      setError("");

      const response = await api.get(
        `/reviews/product/${productId}`
      );

      setReviews(
        Array.isArray(response.data?.reviews)
          ? response.data.reviews
          : []
      );

      setSummary({
        averageRating: Number(
          response.data?.summary?.averageRating || 0
        ),

        totalReviews: Number(
          response.data?.summary?.totalReviews || 0
        ),

        ratingDistribution:
          response.data?.summary?.ratingDistribution || {
            1: 0,
            2: 0,
            3: 0,
            4: 0,
            5: 0,
          },
      });
    } catch (requestError) {
      console.error(
        "Load reviews error:",
        requestError
      );

      setError(
        requestError.response?.data?.message ||
          "Unable to load customer reviews."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadReviews();
  }, [productId]);

  // ======================================================
  // SUBMIT REVIEW
  // ======================================================

  const submitReview = async (event) => {
    event.preventDefault();

    setError("");
    setSuccess("");

    if (!customer?._id) {
      setError(
        "Please log in before writing a review."
      );
      return;
    }

    if (
      !Number.isInteger(rating) ||
      rating < 1 ||
      rating > 5
    ) {
      setError(
        "Please select a rating between 1 and 5 stars."
      );
      return;
    }

    if (!comment.trim()) {
      setError("Please write your experience.");
      return;
    }

    if (comment.trim().length < 5) {
      setError(
        "Your review must contain at least 5 characters."
      );
      return;
    }

    try {
      setSubmitting(true);

      const response = await api.post(
        "/reviews",
        {
          productId,
          userId: customer._id,

          userName:
            customer.name?.trim() || "Customer",

          rating,
          title: title.trim(),
          comment: comment.trim(),
        }
      );

      setTitle("");
      setComment("");
      setRating(5);

      setSuccess(
        response.data?.message ||
          "Your review was submitted successfully."
      );

      await loadReviews();
    } catch (requestError) {
      console.error(
        "Submit review error:",
        requestError
      );

      setError(
        requestError.response?.data?.message ||
          "Review could not be submitted."
      );
    } finally {
      setSubmitting(false);
    }
  };

  // ======================================================
  // HELPFUL / NOT HELPFUL
  // ======================================================

  const markHelpful = async (reviewId, type) => {
    setError("");
    setSuccess("");

    if (!customer?._id) {
      setError(
        "Please log in before voting on a review."
      );
      return;
    }

    try {
      setHelpfulBusyId(`${reviewId}-${type}`);

      const response = await api.post(
        `/reviews/${reviewId}/helpful`,
        {
          userId: customer._id,
          type,
        }
      );

      setReviews((currentReviews) =>
        currentReviews.map((review) =>
          review._id === reviewId
            ? {
                ...review,

                likes: Array.from({
                  length:
                    Number(response.data?.likes) || 0,
                }),

                dislikes: Array.from({
                  length:
                    Number(response.data?.dislikes) || 0,
                }),
              }
            : review
        )
      );
    } catch (requestError) {
      console.error(
        "Review vote error:",
        requestError
      );

      setError(
        requestError.response?.data?.message ||
          "Your vote could not be saved."
      );
    } finally {
      setHelpfulBusyId("");
    }
  };

  const ratingLabel = {
    1: "Very Poor",
    2: "Poor",
    3: "Good",
    4: "Very Good",
    5: "Excellent",
  };

  return (
    <section className="border-t border-[#e4e1da] bg-[#faf9f6]">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-6 md:py-20">

        {/* Heading */}
        <div className="mb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#a66b4f]">
            Ratings & Experiences
          </p>

          <h2 className="mt-3 font-serif text-3xl text-[#30362c] sm:text-4xl md:text-5xl">
            Customer Reviews
          </h2>

          <p className="mt-4 max-w-2xl text-sm leading-7 text-[#77766f]">
            Every experience matters. Discover what customers
            think about this product and share your own story.
          </p>
        </div>

        {/* Messages */}
        {error && (
          <div className="mb-6 rounded-2xl border border-[#e8c9bd] bg-[#fbf0eb] px-5 py-4 text-sm text-[#995b45]">
            {error}
          </div>
        )}

        {success && (
          <div className="mb-6 rounded-2xl border border-[#dfe2d5] bg-[#f1f2eb] px-5 py-4 text-sm text-[#5e6450]">
            {success}
          </div>
        )}

        {/* Summary and Review Form */}
        <div className="grid gap-6 lg:grid-cols-5">

          {/* Rating Summary */}
          <div className="rounded-3xl border border-[#e4e1da] bg-white p-6 shadow-sm sm:p-8 lg:col-span-2">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a66b4f]">
              Product Rating
            </p>

            <h3 className="mt-3 font-serif text-2xl text-[#30362c]">
              Overall Rating
            </h3>

            <div className="mt-7 flex flex-wrap items-end gap-5">
              <div className="font-serif text-6xl leading-none text-[#30362c]">
                {Number(
                  summary.averageRating || 0
                ).toFixed(1)}
              </div>

              <div className="pb-1">
                <Stars
                  value={summary.averageRating || 0}
                  size={23}
                />

                <p className="mt-2 text-sm text-[#77766f]">
                  Based on {summary.totalReviews || 0}{" "}
                  review
                  {summary.totalReviews === 1 ? "" : "s"}
                </p>
              </div>
            </div>

            {/* Rating Distribution */}
            <div className="mt-9 space-y-4">
              {[5, 4, 3, 2, 1].map((star) => {
                const count = Number(
                  summary.ratingDistribution?.[star] || 0
                );

                const percentage =
                  summary.totalReviews > 0
                    ? Math.round(
                        (count / summary.totalReviews) * 100
                      )
                    : 0;

                return (
                  <div
                    key={star}
                    className="grid grid-cols-[45px_1fr_35px] items-center gap-3"
                  >
                    <span className="flex items-center gap-1 text-sm font-semibold text-[#30362c]">
                      {star}
                      <FaStar className="text-xs text-[#b58b52]" />
                    </span>

                    <div className="h-2.5 overflow-hidden rounded-full bg-[#eeeae2]">
                      <div
                        className="h-full rounded-full bg-[#b58b52] transition-all duration-500"
                        style={{
                          width: `${percentage}%`,
                        }}
                      />
                    </div>

                    <span className="text-right text-sm text-[#77766f]">
                      {count}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Review Form */}
          <form
            onSubmit={submitReview}
            className="rounded-3xl border border-[#e4e1da] bg-white p-6 shadow-sm sm:p-8 lg:col-span-3"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a66b4f]">
              Share your experience
            </p>

            <h3 className="mt-3 font-serif text-2xl text-[#30362c] sm:text-3xl">
              Write a Review
            </h3>

            <p className="mt-2 text-sm leading-6 text-[#77766f]">
              Tell other customers what you think about
              this product.
            </p>

            {/* Rating */}
            <div className="mt-7">
              <label className="mb-3 block text-sm font-semibold text-[#30362c]">
                Your Rating
              </label>

              <div className="flex flex-wrap items-center gap-4">
                <Stars
                  value={rating}
                  onChange={setRating}
                  size={29}
                />

                <span className="rounded-full bg-[#f5f0e7] px-3 py-2 text-xs font-semibold text-[#927044]">
                  {ratingLabel[rating]}
                </span>
              </div>
            </div>

            {/* Review Title */}
            <div className="mt-6">
              <label
                htmlFor="review-title"
                className="mb-2 block text-sm font-semibold text-[#30362c]"
              >
                Review Title
                <span className="font-normal text-[#99968c]">
                  {" "} (optional)
                </span>
              </label>

              <input
                id="review-title"
                type="text"
                value={title}
                maxLength={120}
                onChange={(event) =>
                  setTitle(event.target.value)
                }
                placeholder="For example: Excellent quality"
                className="w-full rounded-xl border border-[#e4e1da] bg-[#faf9f6] px-5 py-4 text-sm text-[#30362c] outline-none transition focus:border-[#5e6450]"
              />

              <p className="mt-1 text-right text-xs text-[#99968c]">
                {title.length}/120
              </p>
            </div>

            {/* Review Comment */}
            <div className="mt-4">
              <label
                htmlFor="review-comment"
                className="mb-2 block text-sm font-semibold text-[#30362c]"
              >
                Your Experience
              </label>

              <textarea
                id="review-comment"
                value={comment}
                maxLength={2000}
                onChange={(event) =>
                  setComment(event.target.value)
                }
                placeholder="What did you like or dislike about this product?"
                required
                rows={6}
                className="w-full resize-none rounded-xl border border-[#e4e1da] bg-[#faf9f6] px-5 py-4 text-sm leading-6 text-[#30362c] outline-none transition focus:border-[#5e6450]"
              />

              <p className="mt-1 text-right text-xs text-[#99968c]">
                {comment.length}/2000
              </p>
            </div>

            {!customer?._id && (
              <p className="mt-4 rounded-xl border border-[#ead8c6] bg-[#faf6ef] px-4 py-3 text-sm text-[#a66b4f]">
                Please log in before submitting a review.
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="mt-6 w-full rounded-xl bg-[#30362c] px-8 py-4 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#5e6450] disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
            >
              {submitting
                ? "Submitting Review..."
                : "Submit Review"}
            </button>
          </form>
        </div>

        {/* Customer Feedback */}
        <div className="mt-16">
          <div className="mb-7">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a66b4f]">
              What customers say
            </p>

            <h3 className="mt-3 font-serif text-2xl text-[#30362c] sm:text-3xl">
              Customer Feedback
            </h3>

            <p className="mt-2 text-sm text-[#77766f]">
              {summary.totalReviews || 0} published review
              {summary.totalReviews === 1 ? "" : "s"}
            </p>
          </div>

          {loading ? (
            <div className="rounded-3xl border border-[#e4e1da] bg-white p-14 text-center">
              <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-[#e4e1da] border-t-[#30362c]" />

              <p className="mt-4 text-sm font-medium text-[#77766f]">
                Loading reviews...
              </p>
            </div>
          ) : reviews.length === 0 ? (
            <div className="rounded-3xl border border-[#e4e1da] bg-white p-12 text-center shadow-sm">
              <FaRegStar className="mx-auto text-5xl text-[#d8d5cc]" />

              <h4 className="mt-5 font-serif text-2xl text-[#30362c]">
                No Reviews Yet
              </h4>

              <p className="mt-2 text-sm text-[#77766f]">
                Be the first customer to review this product.
              </p>
            </div>
          ) : (
            <div className="grid gap-5 md:grid-cols-2">
              {reviews.map((review) => (
                <article
                  key={review._id}
                  className="rounded-3xl border border-[#e4e1da] bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md sm:p-7"
                >
                  {/* Customer Information */}
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-3">
                      <FaUserCircle className="shrink-0 text-4xl text-[#c8c7bb]" />

                      <div>
                        <h4 className="font-semibold text-[#30362c]">
                          {review.userName || "Customer"}
                        </h4>

                        <div className="mt-2">
                          <Stars
                            value={review.rating}
                            size={17}
                          />
                        </div>

                        {review.verifiedPurchase && (
                          <p className="mt-2 flex items-center gap-2 text-xs font-semibold text-[#5e6450]">
                            <FaCheckCircle />
                            Verified Purchase
                          </p>
                        )}
                      </div>
                    </div>

                    <span className="whitespace-nowrap text-xs text-[#99968c]">
                      {review.createdAt
                        ? new Date(
                            review.createdAt
                          ).toLocaleDateString("en-IN", {
                            day: "2-digit",
                            month: "short",
                            year: "numeric",
                          })
                        : ""}
                    </span>
                  </div>

                  {/* Review Content */}
                  {review.title && (
                    <h5 className="mt-6 font-serif text-xl text-[#30362c]">
                      {review.title}
                    </h5>
                  )}

                  <p className="mt-3 break-words whitespace-pre-wrap text-sm leading-7 text-[#77766f]">
                    {review.comment}
                  </p>

                  {/* Helpful Actions */}
                  <div className="mt-6 border-t border-[#e4e1da] pt-5">
                    <p className="mb-3 text-xs font-medium text-[#99968c]">
                      Was this review helpful?
                    </p>

                    <div className="flex flex-wrap gap-3">
                      <button
                        type="button"
                        disabled={
                          helpfulBusyId ===
                          `${review._id}-like`
                        }
                        onClick={() =>
                          markHelpful(review._id, "like")
                        }
                        className="flex items-center gap-2 rounded-full border border-[#e4e1da] px-4 py-2 text-xs font-medium text-[#77766f] transition hover:border-[#aeb5a0] hover:bg-[#f1f2eb] hover:text-[#5e6450] disabled:opacity-50"
                      >
                        <FaThumbsUp />
                        Helpful
                        <span>
                          {review.likes?.length || 0}
                        </span>
                      </button>

                      <button
                        type="button"
                        disabled={
                          helpfulBusyId ===
                          `${review._id}-dislike`
                        }
                        onClick={() =>
                          markHelpful(review._id, "dislike")
                        }
                        className="flex items-center gap-2 rounded-full border border-[#e4e1da] px-4 py-2 text-xs font-medium text-[#77766f] transition hover:border-[#d6b9ad] hover:bg-[#fbf0eb] hover:text-[#a66b4f] disabled:opacity-50"
                      >
                        <FaThumbsDown />
                        <span>
                          {review.dislikes?.length || 0}
                        </span>
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
