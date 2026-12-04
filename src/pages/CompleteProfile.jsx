
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaUser,
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
  FaArrowLeft,
  FaCheckCircle,
} from "react-icons/fa";

import api from "../api/client";

export default function CompleteProfile() {
  const navigate = useNavigate();

  const customer = JSON.parse(localStorage.getItem("customer")) || {};

  const [form, setForm] = useState({
    phone: customer.phone || "",
    name: "",
    email: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
    landmark: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSave = async () => {
    if (
      !form.name ||
      !form.phone ||
      !form.address ||
      !form.city ||
      !form.state ||
      !form.pincode
    ) {
      alert("Please fill all required fields");
      return;
    }

    try {
      const res = await api.post(
        "/users/complete-profile",
        form
      );

      localStorage.setItem(
        "customer",
        JSON.stringify(res.data.user)
      );

      localStorage.setItem(
        "deliveryLocation",
        JSON.stringify({
          label: `${form.city}, ${form.state}`,
          pincode: form.pincode,
        })
      );

      alert("Profile completed successfully");

      navigate("/");
    } catch (error) {
      console.log(error);
      alert(
        error.response?.data?.message ||
          "Profile save failed"
      );
    }
  };

  return (
    <div className="min-h-screen bg-[#faf9f6] px-4 py-8 sm:px-6 sm:py-12">
      <div className="max-w-4xl mx-auto">

        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-sm font-semibold text-[#5e6450] hover:text-[#30362c] transition mb-6"
        >
          <FaArrowLeft />
          Go Back
        </button>

        <div className="bg-white rounded-2xl sm:rounded-3xl border border-[#e4e1da] shadow-sm overflow-hidden">

          {/* Header */}

          <div className="bg-[#30362c] px-6 py-9 sm:px-10 sm:py-12 text-white">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-11 h-11 rounded-full bg-white/10 flex items-center justify-center">
                <FaUser className="text-[#d5b49a] text-lg" />
              </div>

              <span className="text-xs uppercase tracking-[0.22em] text-[#d5b49a] font-semibold">
                OGY Store
              </span>
            </div>

            <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl leading-tight">
              Complete Your Profile
            </h1>

            <p className="text-sm sm:text-base text-white/65 mt-3 max-w-xl leading-relaxed">
              Add your personal and delivery details once for a smoother shopping and checkout experience.
            </p>
          </div>

          {/* Form */}

          <div className="p-5 sm:p-8 md:p-10">

            <div className="mb-8">
              <h2 className="font-serif text-2xl text-[#30362c]">
                Personal Information
              </h2>

              <p className="text-sm text-[#77766f] mt-2">
                Fields marked with * are required.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-x-6 gap-y-6">

              <Input
                label="Full Name *"
                name="name"
                value={form.name}
                onChange={handleChange}
                icon={<FaUser />}
                placeholder="Enter your full name"
              />

              <Input
                label="Phone Number *"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                disabled
                icon={<FaPhone />}
              />

              <Input
                label="Email Address"
                name="email"
                value={form.email}
                onChange={handleChange}
                icon={<FaEnvelope />}
                placeholder="Enter your email"
              />

              <Input
                label="House / Street / Area *"
                name="address"
                value={form.address}
                onChange={handleChange}
                icon={<FaMapMarkerAlt />}
                placeholder="Enter your full address"
              />

              <Input
                label="City *"
                name="city"
                value={form.city}
                onChange={handleChange}
                placeholder="Enter your city"
              />

              <Input
                label="State *"
                name="state"
                value={form.state}
                onChange={handleChange}
                placeholder="Enter your state"
              />

              <Input
                label="Pincode *"
                name="pincode"
                value={form.pincode}
                onChange={handleChange}
                placeholder="Enter 6-digit pincode"
              />

              <Input
                label="Landmark"
                name="landmark"
                value={form.landmark}
                onChange={handleChange}
                placeholder="Nearby landmark (optional)"
              />

            </div>

            {/* Save Button */}

            <div className="mt-9 pt-7 border-t border-[#e4e1da]">
              <button
                onClick={handleSave}
                className="w-full sm:w-auto flex items-center justify-center gap-3 bg-[#30362c] text-white px-10 py-4 rounded-full text-sm font-semibold tracking-wide hover:bg-[#5e6450] transition-all duration-300"
              >
                <FaCheckCircle />
                Save Profile
              </button>

              <p className="text-xs text-[#8a887f] mt-4 leading-relaxed">
                Your details will be used to make future deliveries and checkout easier.
              </p>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

function Input({
  label,
  name,
  value,
  onChange,
  disabled,
  icon,
  placeholder,
}) {
  return (
    <div>
      <label className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#5e6450]">
        {icon && <span className="text-[#a66b4f]">{icon}</span>}
        {label}
      </label>

      <input
        type="text"
        name={name}
        value={value}
        onChange={onChange}
        disabled={disabled}
        placeholder={placeholder}
        className="w-full mt-2 px-4 py-3.5 rounded-xl border border-[#e4e1da] bg-[#faf9f6] text-[#30362c] text-sm placeholder:text-[#aaa79e] outline-none transition-all duration-200 focus:border-[#5e6450] focus:ring-2 focus:ring-[#5e6450]/10 disabled:bg-[#f1efe9] disabled:text-[#77766f] disabled:cursor-not-allowed"
      />
    </div>
  );
}