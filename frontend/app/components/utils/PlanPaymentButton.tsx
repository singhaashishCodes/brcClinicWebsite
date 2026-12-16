
"use client";

import { FormEvent, useEffect, useState } from "react";
import { createPortal } from "react-dom";

interface PlanPaymentButtonProps {
  planId: string;
  planName: string;
  planPrice: string;
  featured?: boolean;
}

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

function loadRazorpayScript(): Promise<boolean> {
  return new Promise((resolve) => {
    if (window.Razorpay) {
      resolve(true);
      return;
    }

    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

export default function PlanPaymentButton({
  planId,
  planName,
  planPrice,
  featured = false,
}: PlanPaymentButtonProps) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [step, setStep] = useState<1 | 2>(1);
  const [patientName, setPatientName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");
  const [healthConcern, setHealthConcern] = useState("");
  const [bodyWeight, setBodyWeight] = useState("");

  // Prevent background scrolling while modal is open
  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !loading) {
        setOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleEscape);
    };
  }, [open, loading]);

  const openCheckout = async (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();
    setError("");

    if (step === 1) {
      setStep(2);
      return;
    }

    if (!patientName.trim() || !phone.trim()) {
      setError("Please enter your name and mobile number.");
      return;
    }

    if (
      !age ||
      Number(age) < 1 ||
      Number(age) > 120 ||
      !gender ||
      !healthConcern.trim() ||
      !bodyWeight ||
      Number(bodyWeight) < 1 ||
      Number(bodyWeight) > 500
    ) {
      setError("Please complete all health information with valid values.");
      return;
    }

    setLoading(true);

    try {
      const loaded = await loadRazorpayScript();

      if (!loaded) {
        throw new Error("Unable to load Razorpay. Please try again.");
      }

      const orderResponse = await fetch(
        `${API_URL}/api/payments/create-order`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            patientName: patientName.trim(),
            phone: phone.trim(),
            email: email.trim() || undefined,
            planId,
            healthInfo: {
              age: Number(age),
              gender,
              healthConcern: healthConcern.trim(),
              bodyWeight: Number(bodyWeight),
            },
          }),
        }
      );

      const orderData = await orderResponse.json();

      if (!orderResponse.ok || !orderData.success) {
        throw new Error(
          orderData.message || "Unable to create payment order."
        );
      }

      const razorpay = new window.Razorpay({
        key: orderData.key,
        amount: orderData.order.amount,
        currency: orderData.order.currency,
        name: "Dr BRC Clinic",
        description: planName,
        order_id: orderData.order.id,

        prefill: {
          name: patientName.trim(),
          email: email.trim(),
          contact: phone.trim(),
        },

        theme: { color: "#2563EB" },

        modal: {
          ondismiss: () => setLoading(false),
        },

        handler: async (response: {
          razorpay_order_id: string;
          razorpay_payment_id: string;
          razorpay_signature: string;
        }) => {
          try {
            const verifyResponse = await fetch(
              `${API_URL}/api/payments/verify-payment`,
              {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(response),
              }
            );

            const verifyData = await verifyResponse.json();

            if (!verifyResponse.ok || !verifyData.success) {
              throw new Error(
                verifyData.message || "Payment verification failed."
              );
            }

            window.location.href =
              `/payment-success?paymentId=${encodeURIComponent(
                response.razorpay_payment_id
              )}`;
          } catch (verificationError) {
            setError(
              verificationError instanceof Error
                ? verificationError.message
                : "Unable to verify payment."
            );

            setLoading(false);
          }
        },
      });

      razorpay.on("payment.failed", () => {
        setError("Payment failed. Please try again.");
        setLoading(false);
      });

      setOpen(false);
      razorpay.open();

    } catch (checkoutError) {
      setError(
        checkoutError instanceof Error
          ? checkoutError.message
          : "Unable to open Razorpay."
      );

      setLoading(false);
    }
  };

  return (
    <>
      {/* SELECT PLAN BUTTON */}
      <button
        type="button"
        onClick={() => {
          setError("");
          setStep(1);
          setOpen(true);
        }}
        className={`mt-7 block w-full rounded-full px-5 py-3 text-center text-sm font-bold transition ${
          featured
            ? "bg-blue-600 text-white hover:bg-blue-700"
            : "bg-[#102D50] text-white hover:bg-blue-700"
        }`}
      >
        Select Plan →
      </button>

      {/* FULL SCREEN MODAL */}
      {open &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            className="fixed inset-0 z-[99999] flex min-h-screen items-center justify-center overflow-y-auto bg-slate-950/70 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-labelledby="plan-payment-title"
            onMouseDown={(event) => {
              if (
                event.target === event.currentTarget &&
                !loading
              ) {
                setOpen(false);
              }
            }}
          >
            <div className="relative my-auto w-full max-w-lg overflow-hidden rounded-3xl bg-white shadow-2xl">

              {/* MODAL HEADER */}
              <div className="relative bg-gradient-to-r from-[#102D50] to-[#087F8C] px-7 py-2 text-white">

                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  disabled={loading}
                  className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-2xl transition hover:bg-white/30 disabled:opacity-50"
                  aria-label="Close payment form"
                >
                  ×
                </button>

                <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-200">
                  Dr. BRC Clinic@Home
                </p>

                <h2
                  id="plan-payment-title"
                  className="mt-3 text-2xl font-bold md:text-3xl"
                >
                  Complete Your Registration
                </h2>

                <p className="mt-2 text-sm text-blue-100">
                  Enter your details to continue with your selected care plan.
                </p>
              </div>

              {/* MODAL CONTENT */}
              <div className="p-4">

                {/* SELECTED PLAN */}
                <div className="rounded-2xl border border-blue-100 bg-blue-50 p-2">

                  <p className="text-xs font-bold uppercase tracking-widest text-blue-600">
                    Your Selected Plan
                  </p>

                  <h3 className="mt-2 text-xl font-bold text-[#102D50]">
                    {planName}
                  </h3>

                  <div className="mt-4 flex items-center justify-between border-t border-blue-200 pt-4">

                    <span className="text-sm text-slate-600">
                      Total Amount
                    </span>

                    <span className="text-2xl font-extrabold text-blue-700">
                      {planPrice}
                    </span>

                  </div>
                </div>

                {/* REGISTRATION FORM */}
                <form
                  onSubmit={openCheckout}
                  className="mt-6 space-y-5"
                >
                  <div className="flex items-center gap-3 text-xs font-semibold">
                    <span
                      className={`rounded-full px-3 py-1.5 ${
                        step === 1
                          ? "bg-blue-600 text-white"
                          : "bg-blue-50 text-blue-700"
                      }`}
                    >
                      1. Contact details
                    </span>
                    <span
                      className={`rounded-full px-3 py-1.5 ${
                        step === 2
                          ? "bg-blue-600 text-white"
                          : "bg-slate-100 text-slate-500"
                      }`}
                    >
                      2. Health information
                    </span>
                  </div>

                  {step === 1 ? (
                    <>
                      <div>
                        <label className="block text-sm font-semibold text-slate-700">
                          Full Name *
                        </label>
                        <input
                          value={patientName}
                          onChange={(event) =>
                            setPatientName(event.target.value)
                          }
                          autoComplete="name"
                          placeholder="Enter your full name"
                          className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                          required
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-slate-700">
                          Email Address (Optional)
                        </label>
                        <input
                          value={email}
                          onChange={(event) =>
                            setEmail(event.target.value)
                          }
                          type="email"
                          autoComplete="email"
                          placeholder="Enter email address"
                          className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-slate-700">
                          Mobile Number *
                        </label>
                        <input
                          value={phone}
                          onChange={(event) =>
                            setPhone(event.target.value)
                          }
                          type="tel"
                          autoComplete="tel"
                          placeholder="Enter mobile number"
                          className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                          required
                        />
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <label className="block text-sm font-semibold text-slate-700">
                            Age *
                          </label>
                          <input
                            value={age}
                            onChange={(event) => setAge(event.target.value)}
                            type="number"
                            min="1"
                            max="120"
                            step="1"
                            placeholder="Age in years"
                            className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                            required
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-semibold text-slate-700">
                            Gender *
                          </label>
                          <select
                            value={gender}
                            onChange={(event) => setGender(event.target.value)}
                            className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                            required
                          >
                            <option value="">Select gender</option>
                            <option value="female">Female</option>
                            <option value="male">Male</option>
                            <option value="other">Other</option>
                            <option value="prefer_not_to_say">
                              Prefer not to say
                            </option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-slate-700">
                          Body Weight (kg) *
                        </label>
                        <input
                          value={bodyWeight}
                          onChange={(event) =>
                            setBodyWeight(event.target.value)
                          }
                          type="number"
                          min="1"
                          max="500"
                          step="0.1"
                          placeholder="Enter your weight in kilograms"
                          className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                          required
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-slate-700">
                          Health Concern *
                        </label>
                        <textarea
                          value={healthConcern}
                          onChange={(event) =>
                            setHealthConcern(event.target.value)
                          }
                          rows={3}
                          maxLength={1000}
                          placeholder="Briefly describe your main health concern"
                          className="mt-2 w-full resize-y rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                          required
                        />
                      </div>
                    </>
                  )}

                  {error && (
                    <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">
                      {error}
                    </p>
                  )}

                  <div className="flex gap-3">
                    {step === 2 && (
                      <button
                        type="button"
                        onClick={() => {
                          setError("");
                          setStep(1);
                        }}
                        disabled={loading}
                        className="w-1/3 rounded-full border border-slate-300 px-4 py-4 font-semibold text-slate-700 transition hover:bg-slate-50 disabled:opacity-60"
                      >
                        Back
                      </button>
                    )}
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full rounded-full bg-blue-600 px-6 py-4 font-bold text-white shadow-lg transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {step === 1
                        ? "Continue to Health Information →"
                        : loading
                          ? "Opening Razorpay..."
                          : `Proceed to Pay ${planPrice} →`}
                    </button>
                  </div>

                  <p className="text-center text-xs text-slate-400">
                    Secure payment powered by Razorpay.
                  </p>

                </form>
              </div>
            </div>
          </div>,

          document.body
        )}
    </>
  );
}
