
"use client";

import { useState } from "react";
import {
  getPaymentErrorMessage,
  useCreatePaymentOrderMutation,
  useVerifyPaymentMutation,
} from "@/app/libs/redux/features/api/paymentApi";
import { usePageLoading } from "./loader";
import { toast } from "./ToastProvider";

interface PaymentButtonProps {
  planId: string;
  patientName: string;
  phone: string;
  email?: string;
}

function loadRazorpayScript(): Promise<boolean> {
  return new Promise((resolve) => {
    // Already loaded?
    if (window.Razorpay) {
      resolve(true);
      return;
    }

    const script = document.createElement("script");

    script.src =
      "https://checkout.razorpay.com/v1/checkout.js";

    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);

    document.body.appendChild(script);
  });
}

export default function PaymentButton({
  planId,
  patientName,
  phone,
  email,
}: PaymentButtonProps) {

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [createPaymentOrder] = useCreatePaymentOrderMutation();
  const [verifyPayment] = useVerifyPaymentMutation();
  const { showLoading, hideLoading } = usePageLoading();

  const handlePayment = async () => {
    showLoading(15000);
    try {
      setLoading(true);
      setError("");

      // Validate patient details
      if (!patientName.trim() || !phone.trim()) {
        hideLoading();
        throw new Error(
          "Please enter your name and mobile number"
        );
      }

      // Load Razorpay
      const loaded = await loadRazorpayScript();

      if (!loaded) {
        hideLoading();
        throw new Error(
          "Unable to load Razorpay. Please try again."
        );
      }

      // 1. Create order on backend
      const orderData = await createPaymentOrder({
        patientName,
        phone,
        email,
        planId,
      }).unwrap();

      if (!orderData.success) {
        hideLoading();
        throw new Error(
          orderData.message || "Order creation failed"
        );
      }

      // 2. Open Razorpay checkout
      const options = {
        key: orderData.key,

        amount: orderData.order.amount,

        currency: orderData.order.currency,

        name: "Dr BRC Clinic",

        description: "Personalized Treatment Plan",

        order_id: orderData.order.id,

        prefill: {
          name: patientName,
          email: email || "",
          contact: phone,
        },

        theme: {
          color: "#276749",
        },

        // 3. Verify payment on backend
        handler: async function (response: any) {
          try {
            const verifyData = await verifyPayment(response).unwrap();

            if (!verifyData.success) {
              throw new Error(
                verifyData.message ||
                "Payment verification failed"
              );
            }

            toast.success("Payment verified successfully.");
            // 4. Redirect only after verification
            window.location.href =
              `/payment-success?paymentId=${encodeURIComponent(response.razorpay_payment_id)}`;

          } catch (err: any) {
            setError(getPaymentErrorMessage(err, "Unable to verify payment"));
          } finally {
            setLoading(false);
            hideLoading();
          }
        },

        modal: {
          ondismiss: function () {
            setLoading(false);
            hideLoading();
          },
        },
      };

      const razorpay = new window.Razorpay(options);

      razorpay.on("payment.failed", function () {
        setError(
          "Payment failed. Please try again."
        );

        setLoading(false);
        hideLoading();
      });

      razorpay.open();
      hideLoading();

    } catch (err: any) {
      hideLoading();
      setError(getPaymentErrorMessage(err, "Something went wrong"));

      setLoading(false);
    }
  };

  return (
    <div className="w-full">

      <button
        type="button"
        onClick={handlePayment}
        disabled={loading}
        className="w-full rounded-lg bg-green-700
        px-6 py-3 text-white font-semibold
        hover:bg-green-800 disabled:opacity-50"
      >
        {loading ? "Processing..." : "Pay Now"}
      </button>

      {error && (
        <p className="mt-2 text-sm text-red-600">
          {error}
        </p>
      )}

    </div>
  );
}
