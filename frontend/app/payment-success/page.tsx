
"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";

export default function PaymentSuccess() {
  const searchParams = useSearchParams();

  const paymentId = searchParams.get("paymentId");

  return (
    <main className="min-h-screen flex items-center
    justify-center bg-green-50 p-6">

      <div className="bg-white rounded-2xl
      shadow-md p-8 max-w-md w-full text-center">

        <div className="text-5xl mb-4">
          ✓
        </div>

        <h1 className="text-2xl font-bold text-green-800">
          Payment Verified!
        </h1>

        <p className="text-gray-600 mt-3">
          Thank you for choosing Dr BRC Clinic.
          Your payment has been verified successfully.
        </p>

        {paymentId && (
          <p className="text-xs text-gray-500 mt-4 break-all">
            Payment ID: {paymentId}
          </p>
        )}

        <p className="text-sm text-gray-600 mt-4">
          Our team will contact you regarding
          your personalized treatment plan.
        </p>

        <Link
          href="/"
          className="inline-block mt-6 bg-green-700
          text-white rounded-lg px-6 py-3"
        >
          Back to Home
        </Link>

      </div>

    </main>
  );
}
