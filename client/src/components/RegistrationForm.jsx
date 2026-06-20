import { useState } from "react";

const RegistrationForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
  });

  const [errors, setErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // user typing করলে আগের error remove হবে
    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));

    // success message clear
    setSuccessMessage("");
  };

  const validateForm = () => {
    const newErrors = {};

    // required validation
    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    }

    // email format validation
    if (
      formData.email.trim() &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
    ) {
      newErrors.email = "Please enter a valid email address";
    }

    // phone validation (10 to 15 digits, optional +)
    if (
      formData.phone.trim() &&
      !/^\+?[0-9]{10,15}$/.test(formData.phone)
    ) {
      newErrors.phone = "Please enter a valid phone number";
    }

    return newErrors;
  };
const API_URL = import.meta.env.VITE_API_URL;
  const handleSubmit = async (e) => {
  e.preventDefault();

  const validationErrors = validateForm();

  if (Object.keys(validationErrors).length > 0) {
    setErrors(validationErrors);
    return;
  }

  try {
    setLoading(true);
    setErrors({});
    setSuccessMessage("");

    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    });

    const data = await response.json();

    if (!response.ok) {
      setErrors({
        api: data.message || "Something went wrong. Please try again.",
      });
      return;
    }

    setSuccessMessage(data.message || "Registration successful!");

    setFormData({
      name: "",
      email: "",
      phone: "",
    });
  } catch (error) {
    setErrors({
      api: "Unable to connect to the server. Please try again.",
    });
  } finally {
    setLoading(false);
  }
};

  return (
    <section id="registration" className="py-16 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-10 items-start">
          {/* Left Content */}
          <div>
            <p className="text-blue-600 font-semibold mb-3">
              Reserve Your Spot
            </p>

            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Register for the AI & Robotics Summer Workshop
            </h2>

            <p className="text-gray-600 leading-7 mb-6">
              Fill out the form to enroll in the workshop. Once submitted, our
              team can contact you with the next steps and workshop details.
            </p>

            <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm space-y-4">
              <div>
                <h3 className="font-semibold text-gray-900">Workshop Fee</h3>
                <p className="text-gray-600">₹2,999</p>
              </div>

              <div>
                <h3 className="font-semibold text-gray-900">Start Date</h3>
                <p className="text-gray-600">15 July 2026</p>
              </div>

              <div>
                <h3 className="font-semibold text-gray-900">Mode</h3>
                <p className="text-gray-600">Online</p>
              </div>
            </div>
          </div>

          {/* Right Form */}
          <div className="bg-white border border-gray-200 rounded-2xl shadow-sm p-6 md:p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-2">
              Registration Form
            </h3>
            <p className="text-gray-600 mb-6">
              Enter your details below to submit your enquiry.
            </p>

            {/* API / general error */}
            {errors.api && (
              <div className="mb-4 rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-red-700 text-sm">
                {errors.api}
              </div>
            )}

            {/* success message */}
            {successMessage && (
              <div className="mb-4 rounded-xl bg-green-50 border border-green-200 px-4 py-3 text-green-700 text-sm">
                {successMessage}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Name */}
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  placeholder="Enter full name"
                  value={formData.name}
                  onChange={handleChange}
                  className={`w-full border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                    errors.name ? "border-red-400" : "border-gray-300"
                  }`}
                />
                {errors.name && (
                  <p className="text-red-600 text-sm mt-2">{errors.name}</p>
                )}
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="Enter email address"
                  value={formData.email}
                  onChange={handleChange}
                  className={`w-full border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                    errors.email ? "border-red-400" : "border-gray-300"
                  }`}
                />
                {errors.email && (
                  <p className="text-red-600 text-sm mt-2">{errors.email}</p>
                )}
              </div>

              {/* Phone */}
              <div>
                <label
                  htmlFor="phone"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Phone Number
                </label>
                <input
                  type="text"
                  id="phone"
                  name="phone"
                  placeholder="Enter phone number"
                  value={formData.phone}
                  onChange={handleChange}
                  className={`w-full border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                    errors.phone ? "border-red-400" : "border-gray-300"
                  }`}
                />
                {errors.phone && (
                  <p className="text-red-600 text-sm mt-2">{errors.phone}</p>
                )}
              </div>

              {/* Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-blue-600 text-white font-semibold py-3 rounded-xl hover:bg-blue-700 transition disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {loading ? "Submitting..." : "Register Now"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RegistrationForm;