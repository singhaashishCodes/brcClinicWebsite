import { Suspense } from "react";
import PaymentSuccessContent from "./PaymentSuccessContent";

export default function PaymentSuccessPage() {
  return (
    <Suspense
      fallback={
        <main
          className="flex min-h-screen items-center justify-center bg-green-50 p-6"
          role="status"
        >
          <div className="w-full max-w-md rounded-2xl bg-white p-8 text-center shadow-md">
            Loading payment confirmation...
          </div>
        </main>
      }
    >
      <PaymentSuccessContent />
    </Suspense>
  );
}
