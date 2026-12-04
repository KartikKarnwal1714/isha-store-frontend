
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  FaArrowLeft,
  FaArrowRight,
  FaLock,
  FaMobileAlt,
  FaShieldAlt,
  FaCheckCircle,
} from "react-icons/fa";

import api from "../api/client";

export default function Login() {
  const navigate = useNavigate();

  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleSendOTP = async () => {
    if (phone.length !== 10) {
      setError("Enter a valid 10-digit mobile number");
      return;
    }

    try {
      setLoading(true);
      setError("");
      setMessage("");

      const response = await api.post("/auth/send-otp", {
        phone,
      });

      setOtpSent(true);

      setMessage(
        response.data?.testMode
          ? "Test mode: use the configured test OTP to continue."
          : "OTP sent to your mobile number."
      );
    } catch (sendError) {
      console.error("Send OTP error:", sendError);

      setError(
        sendError.response?.data?.message ||
          "Could not send OTP. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOTP = async () => {
    if (otp.length !== 6) {
      setError("Enter the 6-digit OTP");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const response = await api.post("/auth/verify-otp", {
        phone,
        otp,
      });

      const token = response.data.token;
      const customer = response.data.customer;
      const isProfileComplete = customer?.isProfileComplete || false;

      localStorage.setItem("customerToken", token);
      localStorage.setItem("customer", JSON.stringify(customer));

      if (isProfileComplete) {
        navigate("/");
      } else {
        navigate("/complete-profile");
      }
    } catch (verifyError) {
      console.error("Verify OTP error:", verifyError);

      setError(
        verifyError.response?.data?.message ||
          "Incorrect OTP. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleChangeNumber = () => {
    setOtpSent(false);
    setOtp("");
    setMessage("");
    setError("");
  };

  return (
    <div className="min-h-screen bg-[#faf9f6]">

      {/* Top Navigation */}
      <header className="border-b border-[#e4e1da] bg-[#faf9f6]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-xs font-medium text-[#5e6450] transition hover:text-[#30362c]"
          >
            <FaArrowLeft />
            Back
          </button>

          <button
            type="button"
            onClick={() => navigate("/")}
            className="font-serif text-2xl font-bold tracking-[0.16em] text-[#30362c] sm:text-3xl"
          >
            OGY STORE
          </button>

          <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-wider text-[#5e6450]">
            <FaLock />
            <span className="hidden sm:inline">Secure Login</span>
          </div>
        </div>
      </header>

      {/* Login Content */}
      <main className="mx-auto flex max-w-7xl items-center justify-center px-4 py-8 sm:px-8 sm:py-14 lg:py-16">
        <div className="grid w-full max-w-5xl overflow-hidden rounded-3xl border border-[#e4e1da] bg-white shadow-sm lg:grid-cols-2">

          {/* Image Side */}
          <div className="relative hidden min-h-[620px] overflow-hidden lg:block">
            <img
              src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=1200&auto=format&fit=crop"
              alt="Fashion collection"
              className="absolute inset-0 h-full w-full object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#20251d]/90 via-[#20251d]/20 to-black/10" />

            <div className="absolute inset-x-0 bottom-0 p-10 text-white">
              <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.35em] text-[#d5d5c4]">
                Discover Your Style
              </p>

              <h1 className="font-serif text-5xl leading-tight">
                Fashion that
                <br />
                feels like you.
              </h1>

              <p className="mt-5 max-w-sm text-sm leading-7 text-white/80">
                Explore thoughtfully selected collections and
                find the little details that make your style unique.
              </p>

              <div className="mt-8 flex items-center gap-3 text-xs uppercase tracking-wider text-[#e0ddce]">
                <span className="h-px w-10 bg-[#c8cbb8]" />
                OGY Store Collection
              </div>
            </div>
          </div>

          {/* Form Side */}
          <div className="flex flex-col justify-center px-6 py-10 sm:px-12 sm:py-14 lg:px-12">

            <div className="mb-8">
              <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.3em] text-[#a66b4f]">
                Welcome to OGY Store
              </p>

              <h2 className="font-serif text-3xl text-[#30362c] sm:text-4xl">
                {otpSent ? "Verify Your Number" : "Login or Signup"}
              </h2>

              <p className="mt-3 text-sm leading-7 text-[#77766f]">
                {otpSent
                  ? "Enter the verification code sent to your mobile number to continue."
                  : "Enter your mobile number to access your account, discover offers and enjoy a seamless shopping experience."}
              </p>
            </div>

            {/* Progress */}
            <div className="mb-8 flex items-center gap-3">
              <div className="flex flex-1 items-center gap-2">
                <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#30362c] text-xs text-white">
                  {otpSent ? <FaCheckCircle /> : "1"}
                </div>
                <span className="text-[10px] font-semibold uppercase tracking-wider text-[#30362c]">
                  Mobile
                </span>
              </div>

              <div className="h-px flex-1 bg-[#e4e1da]" />

              <div className="flex flex-1 items-center gap-2">
                <div
                  className={`flex h-7 w-7 items-center justify-center rounded-full text-xs ${
                    otpSent
                      ? "bg-[#30362c] text-white"
                      : "bg-[#f1efe9] text-[#929087]"
                  }`}
                >
                  2
                </div>
                <span
                  className={`text-[10px] font-semibold uppercase tracking-wider ${
                    otpSent ? "text-[#30362c]" : "text-[#929087]"
                  }`}
                >
                  Verification
                </span>
              </div>
            </div>

            {/* Error */}
            {error && (
              <div
                role="alert"
                className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
              >
                {error}
              </div>
            )}

            {/* Success */}
            {message && !error && (
              <div
                role="status"
                className="mb-5 rounded-xl border border-[#d9dfcf] bg-[#f1f3eb] px-4 py-3 text-sm leading-6 text-[#4f6244]"
              >
                {message}
              </div>
            )}

            {/* Mobile Number */}
            <label className="mb-2 block text-xs font-semibold text-[#30362c]">
              Mobile Number
            </label>

            <div className="flex overflow-hidden rounded-xl border border-[#e4e1da] bg-[#faf9f6] transition focus-within:border-[#7d8569]">
              <div className="flex items-center gap-2 border-r border-[#e4e1da] px-4 text-sm font-semibold text-[#5e6450]">
                <FaMobileAlt />
                +91
              </div>

              <input
                type="tel"
                inputMode="numeric"
                maxLength={10}
                placeholder="Enter 10-digit number"
                value={phone}
                disabled={otpSent}
                onChange={(e) => {
                  setPhone(e.target.value.replace(/\D/g, ""));
                  setError("");
                }}
                className="w-full bg-transparent px-4 py-4 text-sm text-[#30362c] outline-none placeholder:text-[#aaa79e] disabled:cursor-not-allowed disabled:opacity-60"
              />
            </div>

            {/* Send OTP */}
            {!otpSent ? (
              <button
                type="button"
                onClick={handleSendOTP}
                disabled={loading}
                className="mt-6 flex w-full items-center justify-center gap-3 rounded-full bg-[#30362c] py-4 text-xs font-semibold uppercase tracking-[0.15em] text-white transition hover:bg-[#5e6450] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Sending OTP..." : "Continue"}
                {!loading && <FaArrowRight />}
              </button>
            ) : (
              <>
                {/* OTP Input */}
                <div className="mt-7">
                  <label className="mb-2 block text-xs font-semibold text-[#30362c]">
                    Enter 6-Digit OTP
                  </label>

                  <input
                    type="text"
                    inputMode="numeric"
                    autoComplete="one-time-code"
                    placeholder="• • • • • •"
                    maxLength={6}
                    value={otp}
                    onChange={(e) => {
                      setOtp(e.target.value.replace(/\D/g, ""));
                      setError("");
                    }}
                    className="w-full rounded-xl border border-[#e4e1da] bg-[#faf9f6] px-4 py-4 text-center text-xl font-semibold tracking-[0.7em] text-[#30362c] outline-none transition placeholder:text-[#c4c1b8] focus:border-[#7d8569]"
                  />
                </div>

                <button
                  type="button"
                  onClick={handleVerifyOTP}
                  disabled={loading}
                  className="mt-6 flex w-full items-center justify-center gap-3 rounded-full bg-[#30362c] py-4 text-xs font-semibold uppercase tracking-[0.15em] text-white transition hover:bg-[#5e6450] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {loading ? "Verifying..." : "Verify & Continue"}
                  {!loading && <FaArrowRight />}
                </button>

                <div className="mt-5 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={handleChangeNumber}
                    disabled={loading}
                    className="text-xs font-semibold text-[#77766f] transition hover:text-[#30362c] disabled:opacity-50"
                  >
                    Change Number
                  </button>

                  <button
                    type="button"
                    onClick={handleSendOTP}
                    disabled={loading}
                    className="text-xs font-semibold text-[#5e6450] transition hover:text-[#30362c] disabled:opacity-50"
                  >
                    Resend OTP
                  </button>
                </div>
              </>
            )}

            {/* Security Note */}
            <div className="mt-9 flex items-start gap-3 rounded-xl bg-[#f1efe9] p-4">
              <FaShieldAlt className="mt-0.5 shrink-0 text-[#5e6450]" />

              <p className="text-[11px] leading-6 text-[#77766f]">
                Your login is verified using a one-time password.
                Never share your OTP with anyone.
              </p>
            </div>

            <p className="mt-7 text-center text-[10px] leading-5 text-[#929087]">
              By continuing, you agree to the applicable terms and
              conditions of OGY Store.
            </p>
          </div>
        </div>
      </main>

      <footer className="pb-6 text-center text-[10px] tracking-wider text-[#929087]">
        OGY STORE · YOUR STYLE, YOUR STORY
      </footer>
    </div>
  );
}
