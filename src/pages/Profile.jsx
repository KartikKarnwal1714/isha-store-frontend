
import { useEffect, useState } from "react";
import {
  FaUser,
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
  FaEdit,
  FaSave,
  FaTimes,
  FaShieldAlt,
} from "react-icons/fa";

export default function Profile() {
  const [isEditing, setIsEditing] = useState(false);

  const [profile, setProfile] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
    landmark: "",
  });

  useEffect(() => {
    const savedCustomer =
      JSON.parse(localStorage.getItem("customer")) || {};
    const savedProfile =
      JSON.parse(localStorage.getItem("customerProfile")) || {};

    setProfile({
      name: savedProfile.name || savedCustomer.name || "",
      phone: savedProfile.phone || savedCustomer.phone || "",
      email: savedProfile.email || savedCustomer.email || "",
      address: savedProfile.address || savedCustomer.address || "",
      city: savedProfile.city || "",
      state: savedProfile.state || "",
      pincode: savedProfile.pincode || "",
      landmark: savedProfile.landmark || "",
    });
  }, []);

  const handleChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value,
    });
  };

  const handleSave = () => {
    if (!profile.name.trim()) {
      alert("Please enter your name");
      return;
    }

    if (!profile.phone.trim()) {
      alert("Please enter your phone number");
      return;
    }

    if (!profile.address.trim()) {
      alert("Please enter your address");
      return;
    }

    localStorage.setItem("customerProfile", JSON.stringify(profile));
    localStorage.setItem("customer", JSON.stringify(profile));

    setIsEditing(false);
    alert("Profile saved successfully");
  };

  const handleCancel = () => {
    const savedProfile =
      JSON.parse(localStorage.getItem("customerProfile")) || profile;

    setProfile(savedProfile);
    setIsEditing(false);
  };

  return (
    <div className="min-h-screen bg-[#faf9f6] px-4 py-8 sm:px-6 lg:py-12">
      <div className="max-w-6xl mx-auto">

        {/* Page Heading */}
        <div className="mb-8">
          <p className="text-xs uppercase tracking-[0.25em] text-[#8a897f] mb-3">
            Your Account
          </p>

          <h1 className="text-4xl sm:text-5xl font-normal text-[#30362c] font-serif">
            My Profile
          </h1>

          <p className="text-sm text-[#77766f] mt-3">
            Manage your personal information and delivery details.
          </p>
        </div>

        {/* Main Profile Card */}
        <div className="bg-white border border-[#e4e1da] rounded-2xl overflow-hidden shadow-sm">

          {/* Header */}
          <div className="bg-[#30362c] text-white px-6 sm:px-9 py-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-[#c4c8b8] mb-3">
                Account Details
              </p>

              <h2 className="text-3xl sm:text-4xl font-serif">
                Welcome Back
              </h2>

              <p className="text-sm text-[#d0d1c8] mt-2">
                Keep your information up to date for a smoother shopping experience.
              </p>
            </div>

            {!isEditing ? (
              <button
                onClick={() => setIsEditing(true)}
                className="flex items-center justify-center gap-2 bg-[#f1efe9] text-[#30362c] px-6 py-3 rounded-full text-sm font-semibold hover:bg-white transition"
              >
                <FaEdit />
                Edit Profile
              </button>
            ) : (
              <div className="flex flex-wrap gap-3">
                <button
                  onClick={handleSave}
                  className="flex items-center gap-2 bg-[#5e6450] text-white px-6 py-3 rounded-full text-sm font-semibold hover:bg-[#737a62] transition"
                >
                  <FaSave />
                  Save Changes
                </button>

                <button
                  onClick={handleCancel}
                  className="flex items-center gap-2 border border-[#8b8c80] text-white px-6 py-3 rounded-full text-sm font-semibold hover:bg-white/10 transition"
                >
                  <FaTimes />
                  Cancel
                </button>
              </div>
            )}
          </div>

          {/* Content */}
          <div className="p-5 sm:p-8 lg:p-10 grid lg:grid-cols-3 gap-8">

            {/* Profile Sidebar */}
            <div className="lg:col-span-1">
              <div className="bg-[#f1efe9] rounded-2xl p-7 text-center border border-[#e4e1da]">

                <div className="w-28 h-28 mx-auto rounded-full bg-[#30362c] text-white flex items-center justify-center text-5xl shadow-sm">
                  <FaUser />
                </div>

                <h3 className="text-2xl font-serif text-[#30362c] mt-6 break-words">
                  {profile.name || "Customer"}
                </h3>

                <p className="text-xs uppercase tracking-[0.16em] text-[#77766f] mt-2">
                  OGY Store Member
                </p>

                <div className="mt-7 bg-white border border-[#e4e1da] rounded-xl p-5 text-left">
                  <div className="flex items-center gap-3 text-[#5e6450] mb-2">
                    <FaPhone />
                    <span className="text-xs uppercase tracking-wider text-[#77766f]">
                      Saved Phone
                    </span>
                  </div>

                  <p className="font-semibold text-[#30362c]">
                    {profile.phone || "Not Added"}
                  </p>
                </div>

                <div className="mt-4 bg-white border border-[#e4e1da] rounded-xl p-5 text-left">
                  <div className="flex items-center gap-3 text-[#5e6450] mb-2">
                    <FaEnvelope />
                    <span className="text-xs uppercase tracking-wider text-[#77766f]">
                      Email Address
                    </span>
                  </div>

                  <p className="font-semibold text-[#30362c] break-all">
                    {profile.email || "Not Added"}
                  </p>
                </div>
              </div>

              <div className="mt-5 flex items-start gap-3 bg-[#e9ece4] border border-[#dce1d4] rounded-xl p-5">
                <FaShieldAlt className="text-[#5e6450] mt-1 shrink-0" />

                <div>
                  <p className="text-sm font-semibold text-[#30362c]">
                    Your Account
                  </p>
                  <p className="text-xs text-[#77766f] mt-1 leading-5">
                    Keep your contact and delivery information accurate.
                  </p>
                </div>
              </div>
            </div>

            {/* Profile Forms */}
            <div className="lg:col-span-2 space-y-7">

              {/* Personal Information */}
              <section className="border border-[#e4e1da] rounded-2xl p-5 sm:p-7">
                <div className="mb-6">
                  <p className="text-xs uppercase tracking-[0.2em] text-[#8a897f] mb-2">
                    Account Information
                  </p>

                  <h3 className="text-2xl font-serif text-[#30362c]">
                    Personal Information
                  </h3>
                </div>

                <div className="grid md:grid-cols-2 gap-5">
                  <InputBox
                    icon={<FaUser />}
                    label="Full Name"
                    name="name"
                    value={profile.name}
                    onChange={handleChange}
                    disabled={!isEditing}
                  />

                  <InputBox
                    icon={<FaPhone />}
                    label="Phone Number"
                    name="phone"
                    value={profile.phone}
                    onChange={handleChange}
                    disabled={!isEditing}
                  />

                  <InputBox
                    icon={<FaEnvelope />}
                    label="Email Address"
                    name="email"
                    value={profile.email}
                    onChange={handleChange}
                    disabled={!isEditing}
                  />
                </div>
              </section>

              {/* Delivery Address */}
              <section className="border border-[#e4e1da] rounded-2xl p-5 sm:p-7">
                <div className="mb-6">
                  <p className="text-xs uppercase tracking-[0.2em] text-[#8a897f] mb-2">
                    Shipping Details
                  </p>

                  <h3 className="text-2xl font-serif text-[#30362c]">
                    Saved Delivery Address
                  </h3>

                  <p className="text-sm text-[#77766f] mt-2 leading-6">
                    Your saved address can be used during checkout and order delivery.
                  </p>
                </div>

                <div className="grid md:grid-cols-2 gap-5">
                  <InputBox
                    icon={<FaMapMarkerAlt />}
                    label="House / Street / Area"
                    name="address"
                    value={profile.address}
                    onChange={handleChange}
                    disabled={!isEditing}
                  />

                  <InputBox
                    label="Landmark"
                    name="landmark"
                    value={profile.landmark}
                    onChange={handleChange}
                    disabled={!isEditing}
                  />

                  <InputBox
                    label="City"
                    name="city"
                    value={profile.city}
                    onChange={handleChange}
                    disabled={!isEditing}
                  />

                  <InputBox
                    label="State"
                    name="state"
                    value={profile.state}
                    onChange={handleChange}
                    disabled={!isEditing}
                  />

                  <InputBox
                    label="Pincode"
                    name="pincode"
                    value={profile.pincode}
                    onChange={handleChange}
                    disabled={!isEditing}
                  />
                </div>

                {!isEditing && (
                  <div className="mt-7 bg-[#f1efe9] border border-[#e4e1da] rounded-xl p-5">
                    <p className="text-xs uppercase tracking-[0.15em] text-[#77766f] mb-3">
                      Complete Address Preview
                    </p>

                    <p className="text-sm font-medium text-[#30362c] leading-7">
                      {profile.address || "No address saved"}
                      {profile.landmark && `, ${profile.landmark}`}
                      {profile.city && `, ${profile.city}`}
                      {profile.state && `, ${profile.state}`}
                      {profile.pincode && ` - ${profile.pincode}`}
                    </p>
                  </div>
                )}
              </section>

              {isEditing && (
                <div className="flex flex-col sm:flex-row justify-end gap-3">
                  <button
                    onClick={handleCancel}
                    className="px-6 py-3 rounded-full border border-[#d8d5cc] text-[#5e6450] text-sm font-semibold hover:bg-[#f1efe9] transition"
                  >
                    Discard Changes
                  </button>

                  <button
                    onClick={handleSave}
                    className="flex items-center justify-center gap-2 px-7 py-3 rounded-full bg-[#30362c] text-white text-sm font-semibold hover:bg-[#5e6450] transition"
                  >
                    <FaSave />
                    Save Profile
                  </button>
                </div>
              )}

            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function InputBox({ icon, label, name, value, onChange, disabled }) {
  return (
    <div>
      <label className="block text-xs uppercase tracking-wider text-[#77766f] font-semibold mb-2">
        {label}
      </label>

      <div
        className={`flex items-center gap-3 border rounded-xl px-4 py-3 transition ${
          disabled
            ? "bg-[#f1efe9] border-[#e4e1da]"
            : "bg-white border-[#b9bdad] focus-within:border-[#5e6450] focus-within:ring-2 focus-within:ring-[#5e6450]/10"
        }`}
      >
        {icon && (
          <span className="text-[#777d68] shrink-0">
            {icon}
          </span>
        )}

        <input
          type="text"
          name={name}
          value={value}
          onChange={onChange}
          disabled={disabled}
          className="w-full min-w-0 outline-none bg-transparent text-sm font-medium text-[#30362c] placeholder:text-[#aaa99f] disabled:cursor-not-allowed"
          placeholder={`Enter ${label}`}
        />
      </div>
    </div>
  );
}
