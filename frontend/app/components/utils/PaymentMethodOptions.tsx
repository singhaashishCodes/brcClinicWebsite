"use client";

interface PaymentMethodOptionsProps {
  planPrice: string;
  loading: boolean;
  onRazorpay: () => void;
  onQrPayment: () => void;
}

export default function PaymentMethodOptions({
  planPrice,
  loading,
  onRazorpay,
  onQrPayment,
}: PaymentMethodOptionsProps) {
  return (
    <div className="space-y-3">
      <p className="text-sm font-bold text-slate-700">
        Choose how you would like to pay
      </p>
      <button
        type="button"
        onClick={onRazorpay}
        disabled={loading}
        className="w-full rounded-2xl bg-blue-600 px-5 py-4 text-left text-white shadow-sm transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
      >
        <span className="block font-bold">
          {loading ? "Opening Razorpay..." : "Pay securely with Razorpay"}
        </span>
        <span className="mt-1 block text-sm text-blue-100">
          Pay {planPrice} using available online payment methods
        </span>
      </button>
      <button
        type="button"
        onClick={onQrPayment}
        disabled={loading}
        className="w-full rounded-2xl border border-slate-300 bg-white px-5 py-4 text-left text-slate-800 transition hover:border-blue-400 hover:bg-blue-50 disabled:cursor-not-allowed disabled:opacity-60"
      >
        <span className="block font-bold">Pay via Razorpay QR code</span>
        <span className="mt-1 block text-sm text-slate-500">
          Scan the QR code and share your payment screenshot
        </span>
      </button>
    </div>
  );
}
