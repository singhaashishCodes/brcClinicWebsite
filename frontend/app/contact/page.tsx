
"use client";

import { useState } from "react";
import { toast } from "@/app/components/utils/ToastProvider";

export default function Contact() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const response = await fetch(
        "https://brc-clinic-website-37r3.vercel.app/api/users/contact",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            formType: "contact",
            name: formData.name.trim(),
            phone: formData.phone.trim(),
            email: formData.email.trim(),
            message: `Subject: ${formData.subject}\n${formData.message.trim()}`,
          }),
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.message || "Failed to submit your enquiry."
        );
      }

      setSuccess("Thank you! Your message has been submitted successfully.");
      toast.success("Your message has been submitted successfully.");

      setFormData({
        name: "",
        phone: "",
        email: "",
        subject: "",
        message: "",
      });

    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again.";
      setError(message);
      toast.error(message);
    } finally {
      setLoading(false);
      window.dispatchEvent(new CustomEvent("app:loading:end"));
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50 flex flex-col justify-center px-5 py-6">

      {/* PREMIUM PAGE HEADER */}
      <div className="text-center mb-1">

        <div className="flex items-center justify-center gap-2">
          <span className="w-8 h-[2px] bg-blue-500 rounded-full"></span>
          <span className="text-blue-600 text-xs font-bold tracking-[0.25em] uppercase">
            DR BRC CLINIC
          </span>
          <span className="w-8 h-[2px] bg-blue-500 rounded-full"></span>
        </div>

        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-blue-950">
          Let's Start a
          <span className="text-blue-600"> Conversation</span>
        </h1>

        <p className="text-gray-600 text-sm md:text-base mt-3 max-w-xl mx-auto leading-relaxed">
          We're here to listen, assist and guide you.
          Connect with our team for any questions or assistance.
        </p>

      </div>

      <div className="max-w-5xl w-full mx-auto bg-white rounded-2xl shadow-xl overflow-hidden grid grid-cols-1 md:grid-cols-5">

        {/* LEFT SIDE */}
        <div className="md:col-span-2 bg-gradient-to-br from-blue-800 to-blue-600 text-white p-6">

          <h2 className="text-xl font-bold mb-2">
            Contact Information
          </h2>

          <p className="text-blue-100 text-sm mb-7">
            Reach out to us for any assistance.
          </p>

          <div className="space-y-6">

            <div className="flex items-center gap-3">
              <span className="bg-white/15 p-3 rounded-lg">📞</span>
              <div>
                <p className="text-xs text-blue-200">Phone</p>
                <p className="text-sm font-semibold">+91 92567 79372</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className="bg-white/15 p-3 rounded-lg">✉️</span>
              <div>
                <p className="text-xs text-blue-200">Email</p>
                <p className="text-sm font-semibold">drbrcclinicrewari@gmail.com</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className="bg-white/15 p-3 rounded-lg">📍</span>
              <div>
                <p className="text-xs text-blue-200">Address</p>
                <p className="text-sm font-semibold">Dharuhera,Rewari, Haryana, India</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className="bg-white/15 p-3 rounded-lg">🕒</span>
              <div>
                <p className="text-xs text-blue-200">Working Hours</p>
                <p className="text-sm font-semibold">24/7</p>
              </div>
            </div>

          </div>

          <div className="mt-8 pt-5 border-t border-blue-400">
            <p className="text-sm font-semibold">
              DR BRC Clinic
            </p>
            <p className="text-xs text-blue-200 mt-1">
              Your Health Is Our First Priority ❤️
            </p>
          </div>

        </div>

        {/* RIGHT SIDE */}
        <div className="md:col-span-3 p-6 md:p-8">

          <h2 className="text-xl font-bold text-blue-950">
            Send Us a Message
          </h2>

          <p className="text-gray-400 text-xs mt-1 mb-5">
            Fill in your details and send us your enquiry.
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

              <div>
                <label className="text-xs font-semibold text-gray-700 block mb-1.5">
                  Full Name *
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-3 text-sm outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-gray-700 block mb-1.5">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  name="phone"
                  required
                  pattern="[0-9]{10}"
                  maxLength={10}
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="10-digit phone number"
                  className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-3 text-sm outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-gray-700 block mb-1.5">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Your email (optional)"
                  className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-3 text-sm outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-gray-700 block mb-1.5">
                  Subject *
                </label>
                <select
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-3 text-sm outline-none focus:border-blue-500"
                >
                  <option value="" disabled>Select subject</option>
                  <option value="Appointment">Appointment</option>
                  <option value="General Enquiry">General Enquiry</option>
                  <option value="Services">Services</option>
                  <option value="Feedback">Feedback</option>
                  <option value="Other">Other</option>
                </select>
              </div>

            </div>

            <div>
              <label className="text-xs font-semibold text-gray-700 block mb-1.5">
                Your Message *
              </label>
              <textarea
                name="message"
                rows={3}
                required
                value={formData.message}
                onChange={handleChange}
                placeholder="Write your message..."
                className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-3 text-sm outline-none focus:border-blue-500 resize-none"
              />
            </div>

            {/* SUCCESS MESSAGE */}
            {success && (
              <div className="bg-green-50 border border-green-200 text-green-700 p-3 rounded-lg text-sm">
                ✓ {success}
              </div>
            )}

            {/* ERROR MESSAGE */}
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-600 p-3 rounded-lg text-sm">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 disabled:cursor-not-allowed text-white py-3 rounded-lg text-sm font-bold transition shadow-md"
            >
              {loading ? "Submitting..." : "Send Message →"}
            </button>

          </form>

        </div>

      </div>

      <p className="text-center text-xs text-gray-400 mt-5">
        © DR BRC Clinic | All Rights Reserved
      </p>

    </main>
  );
}
