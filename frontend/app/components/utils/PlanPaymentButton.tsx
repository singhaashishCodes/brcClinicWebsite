"use client";

import { useEffect, useState } from "react";
import PlanRegistrationModal from "./PlanRegistrationModal";
import QrPaymentModal from "./QrPaymentModal";
import type { PlanRegistrationData } from "./PlanPaymentTypes";
import {
  getPaymentErrorMessage,
  useCreatePaymentOrderMutation,
  useCreateQrPaymentMutation,
  useVerifyPaymentMutation,
} from "@/app/libs/redux/features/api/paymentApi";
import { usePageLoading } from "./loader";
import { toast } from "./ToastProvider";

interface PlanPaymentButtonProps {
  planId: string;
  planName: string;
  planPrice: string;
  featured?: boolean;
}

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
  const [qrOpen, setQrOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [qrPatientName, setQrPatientName] = useState("");
  const [createPaymentOrder] = useCreatePaymentOrderMutation();
  const [createQrPayment] = useCreateQrPaymentMutation();
  const [verifyPayment] = useVerifyPaymentMutation();
  const { showLoading, hideLoading } = usePageLoading();
  const [qrPayment, setQrPayment] = useState<{
    qrPayload: string;
    trackingToken: string;
  } | null>(null);

  useEffect(() => {
    if (!open && !qrOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape" || loading) {
        return;
      }

      if (qrOpen) {
        setQrOpen(false);
      } else {
        setOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleEscape);
    };
  }, [open, qrOpen, loading]);

  const openRazorpayCheckout = async (data: PlanRegistrationData) => {
    setError("");
    setLoading(true);
    showLoading(15000);

    try {
      const loaded = await loadRazorpayScript();

      if (!loaded || !window.Razorpay) {
        hideLoading();
        throw new Error("Unable to load Razorpay. Please try again.");
      }

      const orderData = await createPaymentOrder({
        patientName: data.patientName.trim(),
        phone: data.phone.trim(),
        email: data.email.trim() || undefined,
        planId,
        healthInfo: {
          age: Number(data.age),
          gender: data.gender,
          healthConcern: data.healthConcern.trim(),
          bodyWeight: Number(data.bodyWeight),
        },
      }).unwrap();

      if (!orderData.success) {
        hideLoading();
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
          name: data.patientName.trim(),
          email: data.email.trim(),
          contact: data.phone.trim(),
        },
        theme: { color: "#2563EB" },
        modal: {
          ondismiss: () => {
            setLoading(false);
            hideLoading();
          },
        },
        handler: async (response: {
          razorpay_order_id: string;
          razorpay_payment_id: string;
          razorpay_signature: string;
        }) => {
          try {
            const verifyData = await verifyPayment(response).unwrap();

            if (!verifyData.success) {
              throw new Error(
                verifyData.message || "Payment verification failed."
              );
            }

            toast.success("Payment verified successfully.");
            window.location.href = `/payment-success?paymentId=${encodeURIComponent(
              response.razorpay_payment_id
            )}`;
          } catch (verificationError) {
            setError(
              getPaymentErrorMessage(
                verificationError,
                "Unable to verify payment."
              )
            );
            setLoading(false);
            hideLoading();
          }
        },
      });

      razorpay.on("payment.failed", () => {
        setError("Payment failed. Please try again.");
        setLoading(false);
        hideLoading();
      });

      razorpay.open();
      hideLoading();
    } catch (checkoutError) {
      hideLoading();
      setError(
        getPaymentErrorMessage(checkoutError, "Unable to open Razorpay.")
      );
      setLoading(false);
    }
  };

  const openQrPayment = async (data: PlanRegistrationData) => {
    setError("");
    setLoading(true);

    try {
      const result = await createQrPayment({
        patientName: data.patientName.trim(),
        phone: data.phone.trim(),
        email: data.email.trim() || undefined,
        planId,
        healthInfo: {
          age: Number(data.age),
          gender: data.gender,
          healthConcern: data.healthConcern.trim(),
          bodyWeight: Number(data.bodyWeight),
        },
      }).unwrap();

      setQrPatientName(data.patientName.trim());
      setQrPayment({
        qrPayload: result.qrPayload,
        trackingToken: result.trackingToken,
      });
      setQrOpen(true);
      toast.success("Your plan-specific payment QR is ready.");
    } catch (qrError) {
      setError(
        getPaymentErrorMessage(qrError, "Unable to create UPI payment QR.")
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setError("");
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

      {open && (
        <PlanRegistrationModal
          planName={planName}
          planPrice={planPrice}
          loading={loading}
          error={error}
          onClose={() => {
            setOpen(false);
            setError("");
          }}
          onRazorpay={openRazorpayCheckout}
          onQrPayment={openQrPayment}
        />
      )}

      {qrOpen && (
        <QrPaymentModal
          planName={planName}
          planPrice={planPrice}
          patientName={qrPatientName}
          qrPayload={qrPayment?.qrPayload ?? ""}
          trackingToken={qrPayment?.trackingToken ?? ""}
          onClose={() => setQrOpen(false)}
        />
      )}
    </>
  );
}
