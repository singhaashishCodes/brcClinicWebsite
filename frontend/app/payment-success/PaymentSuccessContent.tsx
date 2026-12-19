"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";

export default function PaymentSuccessContent() {
  const searchParams = useSearchParams();
  const paymentId = searchParams.get("paymentId");

  return (
    <main className="flex min-h-screen items-center justify-center bg-green-50 p-6">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 text-center shadow-md">
        <div className="mb-4 text-5xl">✓</div>

        <h1 className="text-2xl font-bold text-green-800">
          Payment Verified!
        </h1>

        <p className="mt-3 text-gray-600">
          Thank you for choosing Dr BRC Clinic. Your payment has been verified
          successfully.
        </p>

        {paymentId && (
          <p className="mt-4 break-all text-xs text-gray-500">
            Payment ID: {paymentId}
          </p>
        )}

        <p className="mt-4 text-sm text-gray-600">
          Our team will contact you regarding your personalized treatment plan.
        </p>

        <Link
          href="/"
          className="mt-6 inline-block rounded-lg bg-green-700 px-6 py-3 text-white"
        >
          Back to Home
        </Link>
      </div>
    </main>
  );
}
