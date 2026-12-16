
"use client";

import { useState } from "react";

interface PaymentButtonProps {
  planId: string;
  patientName: string;
  phone: string;
  email?: string;
}

const API_URL = process.env.NEXT_PUBLIC_API_URL;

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

  const handlePayment = async () => {
    try {
      setLoading(true);
      setError("");

      // Validate patient details
      if (!patientName.trim() || !phone.trim()) {
        throw new Error(
          "Please enter your name and mobile number"
        );
      }

      // Load Razorpay
      const loaded = await loadRazorpayScript();

      if (!loaded) {
        throw new Error(
          "Unable to load Razorpay. Please try again."
        );
      }

      // 1. Create order on backend
      const orderResponse = await fetch(
        `${API_URL}/api/payments/create-order`,
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            patientName,
            phone,
            email,
            planId,
          }),
        }
      );

      const orderData = await orderResponse.json();

      if (!orderResponse.ok || !orderData.success) {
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
            const verifyResponse = await fetch(
              `${API_URL}/api/payments/verify-payment`,
              {
                method: "POST",

                headers: {
                  "Content-Type": "application/json",
                },

                body: JSON.stringify(response),
              }
            );

            const verifyData = await verifyResponse.json();

            if (
              !verifyResponse.ok ||
              !verifyData.success
            ) {
              throw new Error(
                verifyData.message ||
                "Payment verification failed"
              );
            }

            // 4. Redirect only after verification
            window.location.href =
              `/payment-success?paymentId=${encodeURIComponent(response.razorpay_payment_id)}`;

          } catch (err: any) {
            setError(
              err.message ||
              "Unable to verify payment"
            );
          } finally {
            setLoading(false);
          }
        },

        modal: {
          ondismiss: function () {
            setLoading(false);
          },
        },
      };

      const razorpay = new window.Razorpay(options);

      razorpay.on("payment.failed", function () {
        setError(
          "Payment failed. Please try again."
        );

        setLoading(false);
      });

      razorpay.open();

    } catch (err: any) {
      setError(
        err.message || "Something went wrong"
      );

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
