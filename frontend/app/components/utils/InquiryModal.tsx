
"use client";

import { useState } from "react";
import {
  submitInquiry,
  type InquiryFormType,
  type InquirySubmission,
} from "@/app/lib/api/inquiries";
import { toast } from "./ToastProvider";

type FormType = InquiryFormType;

interface InquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  formType: FormType;
}

interface FormData {
  name: string;
  phone: string;
  email: string;
  message: string;
  bodyWeight: string;
  symptoms: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
}

const initialForm = (): FormData => ({
  name: "",
  phone: "",
  email: "",
  message: "",
  bodyWeight: "",
  symptoms: "",
  address: "",
  city: "",
  state: "",
  pincode: "",
});

export default function InquiryModal({
  isOpen,
  onClose,
  formType,
}: InquiryModalProps) {
  const [formData, setFormData] = useState<FormData>(
    () => initialForm()
  );

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  if (!isOpen) return null;

  const isAppointment = formType === "appointment";

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleClose = () => {
    if (loading) return;

    setFormData(initialForm());
    setSuccess(false);
    setError("");
    onClose();
  };

 
const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();

  setLoading(true);
  setError("");
  setSuccess(false);

  try {
    const payload = {
      formType,
      name: formData.name.trim(),
      phone: formData.phone.trim(),
      email: formData.email.trim(),
      message: formData.message.trim(),
      address: formData.address.trim(),
      city: formData.city.trim(),
      state: formData.state.trim(),
      pincode: formData.pincode.trim(),

      ...(formType === "appointment" && {
        bodyWeight: formData.bodyWeight
          ? Number(formData.bodyWeight)
          : undefined,
        symptoms: formData.symptoms.trim(),
      }),
    };

    const response = await fetch(
      `http://localhost:5000/api/users/appointment`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      }
    );

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Something went wrong");
    }

    setSuccess(true);
    toast.success("Request submitted successfully.");

    // Close modal after successful submission
    setTimeout(() => {
      onClose();
    }, 1500);

  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Failed to submit form";
    setError(message);
    toast.error(message);
  } finally {
    setLoading(false);
    window.dispatchEvent(new CustomEvent("app:loading:end"));
  }
};


  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4"
      onClick={handleClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="inquiry-title"
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-white rounded-2xl shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* HEADER */}
        <div className="sticky top-0 z-10 bg-white border-b px-6 py-5 flex justify-between items-center">
          <div>
            <p className="text-teal-600 text-xs font-bold tracking-widest">
              DR BRC CLINIC
            </p>

            <h2
              id="inquiry-title"
              className="text-2xl font-bold text-blue-950 mt-1"
            >
              {isAppointment
                ? "Book an Appointment"
                : "Contact Us"}
            </h2>

            <p className="text-gray-500 text-sm mt-1">
              {isAppointment
                ? "Share your details to schedule a consultation."
                : "We would love to hear from you."}
            </p>
          </div>

          <button
            type="button"
            onClick={handleClose}
            disabled={loading}
            aria-label="Close modal"
            className="text-gray-500 hover:text-red-500 text-3xl disabled:opacity-40"
          >
            &times;
          </button>
        </div>

        {/* SUCCESS STATE */}
        {success ? (
          <div className="p-10 text-center">
            <div className="w-16 h-16 mx-auto rounded-full bg-green-100 text-green-600 flex items-center justify-center text-3xl">
              ✓
            </div>

            <h3 className="text-2xl font-bold text-blue-950 mt-5">
              Request Submitted!
            </h3>

            <p className="text-gray-600 mt-2">
              Thank you for contacting Dr BRC Clinic.
              Our team will get in touch with you shortly.
            </p>

            <button
              onClick={handleClose}
              className="mt-6 bg-blue-600 text-white px-8 py-3 rounded-xl font-semibold hover:bg-blue-700"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-5">

            {/* PERSONAL DETAILS */}
            <div>
              <h3 className="text-sm font-bold text-blue-950 mb-4">
                Personal Information
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Full Name *
                  </label>

                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    maxLength={100}
                    placeholder="Enter your full name"
                    className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 text-black"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Mobile Number *
                  </label>

                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    maxLength={10}
                    inputMode="numeric"
                    placeholder="10-digit mobile number"
                    className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 text-black"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address
                  </label>

                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="your@email.com"
                    className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 text-black"
                  />
                </div>
              </div>
            </div>

            {/* APPOINTMENT DETAILS */}
            {isAppointment && (
              <div className="border-t pt-5">
                <h3 className="text-sm font-bold text-blue-950 mb-4">
                  Health Information
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                  <div>
                    <label className="block text-sm font-medium  mb-2 text-gray-700">
                      Body Weight (kg)
                    </label>

                    <input
                      type="number"
                      name="bodyWeight"
                      value={formData.bodyWeight}
                      onChange={handleChange}
                      min="0"
                      step="0.1"
                      placeholder="e.g. 65"
                      className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 text-black"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Symptoms / Health Concerns
                    </label>

                    <input
                      type="text"
                      name="symptoms"
                      value={formData.symptoms}
                      onChange={handleChange}
                      maxLength={500}
                      placeholder="Describe your concerns"
                      className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 text-black"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* ADDRESS - OPTIONAL */}
            <div className="border-t pt-5">
              <h3 className="text-sm font-bold text-blue-950 mb-1">
                Address Details
                <span className="text-gray-400 font-normal ml-2">
                  (Optional)
                </span>
              </h3>

              <p className="text-gray-500 text-xs mb-4">
                Share your address if you would like our team to know your location.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-black">

                <div className="sm:col-span-2">
                  <input
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    maxLength={200}
                    placeholder="House No. / Street / Area"
                    className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  maxLength={100}
                  placeholder="City"
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                />

                <input
                  type="text"
                  name="state"
                  value={formData.state}
                  onChange={handleChange}
                  maxLength={100}
                  placeholder="State"
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                />

                <div>
                  <input
                    type="text"
                    name="pincode"
                    value={formData.pincode}
                    onChange={handleChange}
                    maxLength={10}
                    placeholder="PIN Code"
                    className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
            </div>

            {/* MESSAGE */}
            <div className="border-t pt-5">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Additional Message
              </label>

              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows={3}
                maxLength={1000}
                placeholder="Write your message here..."
                className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 resize-none text-black"
              />
            </div>

            {/* ERROR */}
            {error && (
              <p role="alert" className="text-red-600 text-sm bg-red-50 p-3 rounded-lg">
                {error}
              </p>
            )}

            {/* SUBMIT */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-xl font-bold transition disabled:opacity-60"
            >
              {loading
                ? "Submitting..."
                : isAppointment
                  ? "Submit Appointment Request →"
                  : "Send Message →"}
            </button>

            <p className="text-center text-gray-400 text-xs">
              Your information will be kept confidential.
            </p>
          </form>
        )}
      </div>
    </div>
  );
}
