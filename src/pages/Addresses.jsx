
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { useCart } from "../CartContext";

import {
  FaArrowLeft,
  FaCheck,
  FaEdit,
  FaHome,
  FaMapMarkerAlt,
  FaPlus,
  FaTrash,
  FaTimes,
  FaBriefcase,
  FaLocationArrow,
} from "react-icons/fa";

import { API_URL } from "../utils/apiUrl";

const EMPTY_FORM = {
  fullName: "",
  phone: "",
  house: "",
  area: "",
  landmark: "",
  city: "",
  state: "",
  pincode: "",
  country: "India",
  addressType: "Home",
  isDefault: false,
};

export default function Addresses() {
  const navigate = useNavigate();
  const { setSelectedAddress } = useCart();

  const [customer, setCustomer] = useState(null);
  const [addresses, setAddresses] = useState([]);
  const [form, setForm] = useState(EMPTY_FORM);

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [busyId, setBusyId] = useState(null);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [locating, setLocating] = useState(false);
  const [pincodeLookupLoading, setPincodeLookupLoading] = useState(false);

  const fetchAddresses = async (customerId) => {
    try {
      setLoading(true);
      setError("");

      const response = await axios.get(
        `${API_URL}/addresses/${customerId}`
      );

      setAddresses(
        Array.isArray(response.data?.addresses)
          ? response.data.addresses
          : []
      );
    } catch (requestError) {
      console.error(requestError);

      setError(
        requestError.response?.data?.message ||
          "Addresses could not be loaded."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let savedCustomer = null;

    try {
      savedCustomer = JSON.parse(
        localStorage.getItem("customer") || "null"
      );
    } catch (parseError) {
      console.error(parseError);
    }

    if (!savedCustomer?._id) {
      navigate("/login");
      return;
    }

    setCustomer(savedCustomer);
    fetchAddresses(savedCustomer._id);
  }, [navigate]);

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;

    setForm((current) => ({
      ...current,
      [name]: type === "checkbox" ? checked : value,
    }));

    if (name === "pincode") {
      lookupPincode(value);
    }
  };

  const lookupPincode = async (pincode) => {
    const cleanPincode = pincode.trim();

    if (!/^\d{6}$/.test(cleanPincode)) {
      return;
    }

    try {
      setPincodeLookupLoading(true);

      const response = await axios.get(
        `${API_URL}/location/pincode/${cleanPincode}`
      );

      if (response.data?.success) {
        setForm((current) => ({
          ...current,
          city: response.data.city || current.city,
          state: response.data.state || current.state,
          country: response.data.country || current.country,
        }));
      }
    } catch (lookupError) {
      console.error("Pincode lookup error:", lookupError);
    } finally {
      setPincodeLookupLoading(false);
    }
  };

  const useMyLocation = () => {
    if (!navigator.geolocation) {
      setError("Location detection is not supported on this device.");
      return;
    }

    setLocating(true);
    setError("");

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const { latitude, longitude } = position.coords;

          const response = await axios.get(
            `${API_URL}/location/reverse`,
            {
              params: {
                lat: latitude,
                lon: longitude,
              },
            }
          );

          if (!response.data?.success) {
            throw new Error("Reverse geocoding failed");
          }

          const detected = response.data;

          setForm((current) => ({
            ...current,
            area: detected.area || current.area,
            landmark: detected.landmark || current.landmark,
            city: detected.city || current.city,
            state: detected.state || current.state,
            pincode: detected.pincode || current.pincode,
            country: detected.country || current.country,
          }));

          if (detected.pincode) {
            lookupPincode(detected.pincode);
          }

          setSuccess(
            "Location detected. Please check the details below before saving."
          );
        } catch (lookupError) {
          console.error("Reverse geocoding error:", lookupError);

          setError(
            "Could not detect your address. Please enter it manually."
          );
        } finally {
          setLocating(false);
        }
      },
      (geoError) => {
        console.error("Geolocation error:", geoError);

        setError(
          "Location permission was denied. Please enter your address manually."
        );

        setLocating(false);
      }
    );
  };

  const resetForm = () => {
    setForm(EMPTY_FORM);
    setEditingId(null);
    setShowForm(false);
  };

  const validateForm = () => {
    if (!form.fullName.trim()) {
      return "Enter full name";
    }

    if (!/^[6-9]\d{9}$/.test(form.phone.trim())) {
      return "Enter a valid 10-digit phone number";
    }

    if (!form.house.trim()) {
      return "Enter house or flat number";
    }

    if (!form.city.trim()) {
      return "Enter city";
    }

    if (!form.state.trim()) {
      return "Enter state";
    }

    if (!/^\d{6}$/.test(form.pincode.trim())) {
      return "Enter a valid 6-digit pincode";
    }

    return "";
  };

  const saveAddress = async (event) => {
    event.preventDefault();

    const validationMessage = validateForm();

    if (validationMessage) {
      setError(validationMessage);
      return;
    }

    try {
      setSaving(true);
      setError("");
      setSuccess("");

      const payload = {
        ...form,
        fullName: form.fullName.trim(),
        phone: form.phone.trim(),
        house: form.house.trim(),
        area: form.area.trim(),
        landmark: form.landmark.trim(),
        city: form.city.trim(),
        state: form.state.trim(),
        pincode: form.pincode.trim(),
      };

      const response = editingId
        ? await axios.put(
            `${API_URL}/addresses/${customer._id}/${editingId}`,
            payload
          )
        : await axios.post(
            `${API_URL}/addresses/${customer._id}`,
            payload
          );

      setAddresses(response.data.addresses || []);
      setSuccess(response.data.message);
      resetForm();
    } catch (requestError) {
      console.error(requestError);

      setError(
        requestError.response?.data?.message ||
          "Address could not be saved."
      );
    } finally {
      setSaving(false);
    }
  };

  const startEditing = (address) => {
    setEditingId(address._id);

    setForm({
      fullName: address.fullName || "",
      phone: address.phone || "",
      house: address.house || "",
      area: address.area || "",
      landmark: address.landmark || "",
      city: address.city || "",
      state: address.state || "",
      pincode: address.pincode || "",
      country: address.country || "India",
      addressType: address.addressType || "Home",
      isDefault: Boolean(address.isDefault),
    });

    setShowForm(true);
    setError("");
    setSuccess("");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const setDefaultAddress = async (addressId) => {
    try {
      setBusyId(addressId);
      setError("");
      setSuccess("");

      const response = await axios.put(
        `${API_URL}/addresses/${customer._id}/${addressId}/default`
      );

      setAddresses(response.data.addresses || []);
      setSuccess("Default address updated.");
    } catch (requestError) {
      console.error(requestError);

      setError(
        requestError.response?.data?.message ||
          "Default address could not be updated."
      );
    } finally {
      setBusyId(null);
    }
  };

  const deleteAddress = async (addressId) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this address?"
    );

    if (!confirmed) {
      return;
    }

    try {
      setBusyId(addressId);
      setError("");
      setSuccess("");

      const response = await axios.delete(
        `${API_URL}/addresses/${customer._id}/${addressId}`
      );

      setAddresses(response.data.addresses || []);
      setSuccess("Address deleted successfully.");

      if (editingId === addressId) {
        resetForm();
      }
    } catch (requestError) {
      console.error(requestError);

      setError(
        requestError.response?.data?.message ||
          "Address could not be deleted."
      );
    } finally {
      setBusyId(null);
    }
  };

  const getAddressIcon = (type) => {
    if (type === "Office") return <FaBriefcase />;
    if (type === "Other") return <FaMapMarkerAlt />;
    return <FaHome />;
  };

  return (
    <div className="min-h-screen bg-[#faf9f6] text-[#30362c]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">

        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-10">
          <div className="flex items-start gap-4">
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="w-11 h-11 shrink-0 rounded-full border border-[#e4e1da] bg-white flex items-center justify-center hover:bg-[#30362c] hover:text-white transition-all duration-300"
            >
              <FaArrowLeft />
            </button>

            <div>
              <p className="text-xs uppercase tracking-[0.25em] text-[#a66b4f] font-semibold mb-2">
                Your Account
              </p>

              <h1 className="text-3xl md:text-5xl font-normal font-serif tracking-tight">
                My Addresses
              </h1>

              <p className="text-sm text-[#77766f] mt-3">
                Manage your saved delivery addresses.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              setEditingId(null);
              setForm(EMPTY_FORM);
              setShowForm(true);
              setError("");
              setSuccess("");
            }}
            className="flex items-center justify-center gap-2 bg-[#30362c] text-white px-6 py-3.5 rounded-full text-sm font-semibold hover:bg-[#5e6450] transition-all duration-300"
          >
            <FaPlus />
            Add New Address
          </button>
        </div>

        {/* Notifications */}
        {error && (
          <div className="mb-6 bg-red-50 border border-red-200 text-red-700 p-4 rounded-xl flex justify-between items-center text-sm">
            <span>{error}</span>

            <button
              type="button"
              onClick={() => setError("")}
              className="ml-4"
            >
              <FaTimes />
            </button>
          </div>
        )}

        {success && (
          <div className="mb-6 bg-[#edf1e9] border border-[#dce3d5] text-[#4f6247] p-4 rounded-xl flex justify-between items-center text-sm">
            <span>{success}</span>

            <button
              type="button"
              onClick={() => setSuccess("")}
              className="ml-4"
            >
              <FaTimes />
            </button>
          </div>
        )}

        {/* Address Form */}
        {showForm && (
          <form
            onSubmit={saveAddress}
            className="bg-white border border-[#e4e1da] rounded-2xl p-5 md:p-8 mb-10 shadow-sm"
          >
            <div className="flex justify-between items-center mb-7">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-[#a66b4f] font-semibold mb-2">
                  Address Details
                </p>

                <h2 className="text-2xl md:text-3xl font-serif">
                  {editingId ? "Edit Address" : "Add New Address"}
                </h2>
              </div>

              <button
                type="button"
                onClick={resetForm}
                className="w-10 h-10 rounded-full border border-[#e4e1da] flex items-center justify-center hover:bg-[#f1efe9] transition-colors"
              >
                <FaTimes />
              </button>
            </div>

            {/* Current Location */}
            <button
              type="button"
              onClick={useMyLocation}
              disabled={locating}
              className="mb-6 w-full flex items-center justify-center gap-3 border border-[#cbd3c2] bg-[#f4f5f0] text-[#4e5944] py-4 rounded-xl font-semibold text-sm hover:bg-[#e9ede3] transition-colors disabled:opacity-50"
            >
              <FaLocationArrow />

              {locating
                ? "Detecting your location..."
                : "Use My Current Location"}
            </button>

            <p className="text-sm text-[#77766f] mb-7">
              Or enter your address manually. City and state can fill in
              automatically after entering your pincode.
            </p>

            <div className="grid sm:grid-cols-2 gap-x-6 gap-y-5">
              <AddressInput
                label="Full Name"
                name="fullName"
                value={form.fullName}
                onChange={handleChange}
                required
              />

              <AddressInput
                label="Phone Number"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                maxLength={10}
                required
              />

              <AddressInput
                label="House / Flat"
                name="house"
                value={form.house}
                onChange={handleChange}
                required
              />

              <AddressInput
                label="Area / Street"
                name="area"
                value={form.area}
                onChange={handleChange}
              />

              <AddressInput
                label="Landmark"
                name="landmark"
                value={form.landmark}
                onChange={handleChange}
              />

              <AddressInput
                label="City"
                name="city"
                value={form.city}
                onChange={handleChange}
                required
              />

              <AddressInput
                label="State"
                name="state"
                value={form.state}
                onChange={handleChange}
                required
              />

              <AddressInput
                label={
                  pincodeLookupLoading
                    ? "Pincode (looking up...)"
                    : "Pincode"
                }
                name="pincode"
                value={form.pincode}
                onChange={handleChange}
                maxLength={6}
                required
              />

              <div>
                <label className="block text-sm font-semibold mb-2 text-[#30362c]">
                  Address Type
                </label>

                <select
                  name="addressType"
                  value={form.addressType}
                  onChange={handleChange}
                  className="w-full border border-[#e4e1da] rounded-xl px-4 py-3.5 outline-none bg-white text-sm focus:border-[#5e6450] transition-colors"
                >
                  <option value="Home">Home</option>
                  <option value="Office">Office</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2 text-[#30362c]">
                  Country
                </label>

                <input
                  type="text"
                  name="country"
                  value={form.country}
                  onChange={handleChange}
                  className="w-full border border-[#e4e1da] rounded-xl px-4 py-3.5 outline-none text-sm focus:border-[#5e6450] transition-colors"
                />
              </div>
            </div>

            <label className="mt-6 flex items-center gap-3 cursor-pointer text-sm font-medium">
              <input
                type="checkbox"
                name="isDefault"
                checked={form.isDefault}
                onChange={handleChange}
                className="w-4 h-4 accent-[#5e6450]"
              />

              Set as default address
            </label>

            <div className="flex flex-col sm:flex-row gap-3 mt-8">
              <button
                type="submit"
                disabled={saving}
                className="flex-1 bg-[#30362c] text-white py-4 rounded-full text-sm font-semibold hover:bg-[#5e6450] transition-colors disabled:opacity-50"
              >
                {saving
                  ? "Saving..."
                  : editingId
                  ? "Update Address"
                  : "Save Address"}
              </button>

              <button
                type="button"
                onClick={resetForm}
                className="sm:w-40 border border-[#e4e1da] py-4 rounded-full text-sm font-semibold hover:bg-[#f1efe9] transition-colors"
              >
                Cancel
              </button>
            </div>
          </form>
        )}

        {/* Address List */}
        {loading ? (
          <div className="py-24 text-center">
            <div className="w-10 h-10 mx-auto rounded-full border-4 border-[#e4e1da] border-t-[#5e6450] animate-spin" />

            <p className="mt-5 text-sm text-[#77766f]">
              Loading your addresses...
            </p>
          </div>
        ) : addresses.length === 0 ? (
          <div className="bg-white border border-[#e4e1da] rounded-2xl p-10 md:p-16 text-center">
            <div className="w-20 h-20 mx-auto rounded-full bg-[#f1efe9] flex items-center justify-center text-[#5e6450] text-3xl">
              <FaMapMarkerAlt />
            </div>

            <h2 className="text-3xl font-serif mt-6">
              No Saved Addresses
            </h2>

            <p className="text-sm text-[#77766f] mt-3">
              Add your delivery address to make your next checkout easier.
            </p>

            <button
              type="button"
              onClick={() => {
                setEditingId(null);
                setForm(EMPTY_FORM);
                setShowForm(true);
              }}
              className="mt-7 bg-[#30362c] text-white px-7 py-3 rounded-full text-sm font-semibold hover:bg-[#5e6450] transition-colors"
            >
              Add Your First Address
            </button>
          </div>
        ) : (
          <>
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-xl font-serif">
                Saved Addresses
              </h2>

              <span className="text-xs text-[#77766f]">
                {addresses.length} {addresses.length === 1 ? "Address" : "Addresses"}
              </span>
            </div>

            <div className="grid md:grid-cols-2 gap-5">
              {addresses.map((address) => (
                <div
                  key={address._id}
                  className={`bg-white rounded-2xl p-6 border transition-all duration-300 hover:shadow-md ${
                    address.isDefault
                      ? "border-[#8c967d]"
                      : "border-[#e4e1da]"
                  }`}
                >
                  {/* Card Header */}
                  <div className="flex justify-between items-start gap-3">
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 shrink-0 rounded-full bg-[#f1efe9] text-[#5e6450] flex items-center justify-center">
                        {getAddressIcon(address.addressType)}
                      </div>

                      <div>
                        <h3 className="font-semibold text-lg">
                          {address.addressType}
                        </h3>

                        {address.isDefault && (
                          <span className="inline-block mt-1 text-[10px] uppercase tracking-wider font-bold text-[#5e6450] bg-[#edf1e9] px-2.5 py-1 rounded-full">
                            Default Address
                          </span>
                        )}
                      </div>
                    </div>

                    {address.isDefault && (
                      <FaCheck className="text-[#5e6450] mt-2" />
                    )}
                  </div>

                  {/* Address Information */}
                  <div className="mt-6 text-sm text-[#77766f] leading-7">
                    <p className="font-semibold text-[#30362c] text-base">
                      {address.fullName}
                    </p>

                    <p>{address.phone}</p>

                    <p>
                      {address.house}
                      {address.area ? `, ${address.area}` : ""}
                    </p>

                    {address.landmark && (
                      <p>Landmark: {address.landmark}</p>
                    )}

                    <p>
                      {address.city}, {address.state} - {address.pincode}
                    </p>

                    <p>{address.country}</p>
                  </div>

                  {/* Actions */}
                  <div className="grid grid-cols-2 gap-2 mt-6 pt-5 border-t border-[#e4e1da]">
                    {!address.isDefault && (
                      <button
                        type="button"
                        onClick={() => setDefaultAddress(address._id)}
                        disabled={busyId === address._id}
                        className="flex items-center justify-center gap-2 border border-[#e4e1da] py-3 rounded-full text-xs font-semibold hover:bg-[#f1efe9] transition-colors disabled:opacity-50"
                      >
                        <FaCheck />
                        Set Default
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => startEditing(address)}
                      className="flex items-center justify-center gap-2 border border-[#e4e1da] py-3 rounded-full text-xs font-semibold hover:bg-[#f1efe9] transition-colors"
                    >
                      <FaEdit />
                      Edit
                    </button>

                    <button
                      type="button"
                      onClick={() => deleteAddress(address._id)}
                      disabled={busyId === address._id}
                      className="flex items-center justify-center gap-2 border border-[#eadbd5] text-[#a66b4f] py-3 rounded-full text-xs font-semibold hover:bg-[#a66b4f] hover:text-white transition-colors disabled:opacity-50"
                    >
                      <FaTrash />
                      Delete
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setSelectedAddress(address);
                        navigate("/checkout");
                      }}
                      className="flex items-center justify-center gap-2 bg-[#30362c] text-white py-3 rounded-full text-xs font-semibold hover:bg-[#5e6450] transition-colors"
                    >
                      <FaCheck />
                      Deliver Here
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {/* Back to Cart */}
        <div className="mt-10 text-center">
          <Link
            to="/cart"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#5e6450] hover:text-[#a66b4f] transition-colors"
          >
            <FaArrowLeft />
            Back to Cart
          </Link>
        </div>
      </div>
    </div>
  );
}

function AddressInput({
  label,
  name,
  value,
  onChange,
  required = false,
  maxLength,
}) {
  return (
    <div>
      <label className="block text-sm font-semibold mb-2 text-[#30362c]">
        {label}
      </label>

      <input
        type="text"
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        maxLength={maxLength}
        className="w-full border border-[#e4e1da] rounded-xl px-4 py-3.5 outline-none text-sm focus:border-[#5e6450] transition-colors"
      />
    </div>
  );
}
