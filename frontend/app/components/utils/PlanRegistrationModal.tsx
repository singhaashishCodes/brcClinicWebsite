"use client";

import { useRef, useState } from "react";
import { createPortal } from "react-dom";
import ContactDetailsForm from "./ContactDetailsForm";
import HealthInformationForm from "./HealthInformationForm";
import PaymentMethodOptions from "./PaymentMethodOptions";
import type { PlanRegistrationData } from "./PlanPaymentTypes";

interface PlanRegistrationModalProps {
  planName: string;
  planPrice: string;
  loading: boolean;
  error: string;
  onClose: () => void;
  onRazorpay: (data: PlanRegistrationData) => void;
  onQrPayment: (data: PlanRegistrationData) => void;
}

export default function PlanRegistrationModal({
  planName,
  planPrice,
  loading,
  error,
  onClose,
  onRazorpay,
  onQrPayment,
}: PlanRegistrationModalProps) {
  const [step, setStep] = useState<1 | 2>(1);
  const [patientName, setPatientName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");
  const [healthConcern, setHealthConcern] = useState("");
  const [bodyWeight, setBodyWeight] = useState("");
  const formRef = useRef<HTMLFormElement>(null);

  const registrationData: PlanRegistrationData = {
    patientName,
    phone,
    email,
    age,
    gender,
    healthConcern,
    bodyWeight,
  };

  const isFormValid = () => formRef.current?.reportValidity() ?? false;

  if (typeof document === "undefined") {
    return null;
  }

  return createPortal(
    <div
className="fixed inset-0 z-[99999] flex min-h-screen items-center justify-center overflow-y-auto scrollbar-hide bg-slate-950/70 p-4 backdrop-blur-md"      role="dialog"
      aria-modal="true"
      aria-labelledby="plan-payment-title"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !loading) {
          onClose();
        }
      }}
    >
      <div className="relative my-auto max-h-[calc(100vh-3rem)] w-full max-w-lg overflow-y-auto rounded-3xl bg-white shadow-2xl scrollbar-hide">
        <div className="relative bg-gradient-to-r from-[#102D50] to-[#087F8C] px-7 py-2 text-white ">
          <button
            type="button"
            onClick={onClose}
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
            className="mt-3 pr-10 text-2xl font-bold md:text-3xl"
          >
            Complete Your Registration
          </h2>
          <p className="mt-2 text-sm text-blue-100">
            Enter your details to continue with your selected care plan.
          </p>
        </div>

        <div className="p-2 sm:p-4">
          <div className="rounded-2xl border border-blue-100 bg-blue-50 ">
            <p className="text-xs font-bold uppercase tracking-widest text-blue-600">
              Your Selected Plan
            </p>
            <h3 className="mt-2 text-xl font-bold text-[#102D50]">
              {planName}
            </h3>
            <div className="mt-4 flex items-center justify-between border-t border-blue-200 pt-2">
              <span className="text-sm text-slate-600">Total Amount</span>
              <span className="text-2xl font-extrabold text-blue-700">
                {planPrice}
              </span>
            </div>
          </div>

          <form
            ref={formRef}
            onSubmit={(event) => event.preventDefault()}
            className="mt-6 space-y-5"
          >
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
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

            <div className="flex justify-between">
              {step === 2 ? (
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  disabled={loading}
                  className="rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:opacity-60"
                >
                  ← Back
                </button>
              ) : (
                <span />
              )}

              {step === 1 && (
                <button
                  type="button"
                  onClick={() => {
                    if (isFormValid()) {
                      setStep(2);
                    }
                  }}
                  className="rounded-full bg-blue-600 px-4 py-2 text-sm font-bold text-white shadow transition hover:bg-blue-700"
                >
                  Next →
                </button>
              )}
            </div>

            {step === 1 ? (
              <>
                <ContactDetailsForm
                  patientName={patientName}
                  phone={phone}
                  email={email}
                  onPatientNameChange={setPatientName}
                  onPhoneChange={setPhone}
                  onEmailChange={setEmail}
                />
              </>
            ) : (
              <>
                <HealthInformationForm
                  age={age}
                  gender={gender}
                  bodyWeight={bodyWeight}
                  healthConcern={healthConcern}
                  onAgeChange={setAge}
                  onGenderChange={setGender}
                  onBodyWeightChange={setBodyWeight}
                  onHealthConcernChange={setHealthConcern}
                />

                {error && (
                  <p
                    role="alert"
                    className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700"
                  >
                    {error}
                  </p>
                )}

                <PaymentMethodOptions
                  planPrice={planPrice}
                  loading={loading}
                  onRazorpay={() => {
                    if (isFormValid()) {
                      onRazorpay(registrationData);
                    }
                  }}
                  onQrPayment={() => {
                    if (isFormValid()) {
                      onQrPayment(registrationData);
                    }
                  }}
                />

                <p className="text-center text-xs text-slate-400">
                  Online payment securely powered by Razorpay.
                </p>
              </>
            )}
          </form>
        </div>
      </div>
    </div>,
    document.body
  );
}
