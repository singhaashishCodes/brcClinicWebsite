"use client";

import { useState, type FormEvent } from "react";
import { createPortal } from "react-dom";
import { useRouter } from "next/navigation";
import { useDispatch } from "react-redux";
import {
  getPaymentErrorMessage,
  useCreateProductOrderMutation,
  useVerifyProductPaymentMutation,
} from "@/app/libs/redux/features/api/paymentApi";
import { clearCart } from "@/app/libs/redux/features/cart/cartSlice";
import { applyProductCoupon } from "@/app/libs/productCoupons";
import { toast } from "./ToastProvider";

interface ProductCheckoutButtonProps {
  items: Array<{ productId: string; quantity: number }>;
  buttonLabel?: string;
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

export default function ProductCheckoutButton({
  items,
  buttonLabel = "Proceed to Checkout",
}: ProductCheckoutButtonProps) {
  const router = useRouter();
  const dispatch = useDispatch();
  const [createProductOrder] = useCreateProductOrderMutation();
  const [verifyProductPayment] = useVerifyProductPaymentMutation();
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [patientName, setPatientName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [checkoutDetail, setCheckoutDetail] = useState("");
  const [couponInput, setCouponInput] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState<{
    code: string;
    originalPrice: number;
    discountedPrice: number;
  } | null>(null);
  const [couponError, setCouponError] = useState("");
  const isMembership = items.some(
    (item) =>
      item.productId === "premium-health-membership" ||
      item.productId === "premium-health-membership-quarterly"
  );
  const isConsultation = items.some(
    (item) => item.productId === "doctor-consultation"
  );
  const checkoutTitle = isConsultation
    ? "Consultation Checkout"
    : isMembership
    ? "Premium Membership Checkout"
    : "Product Checkout";

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setError("");

    try {
      const scriptLoaded = await loadRazorpayScript();
      if (!scriptLoaded || !window.Razorpay) {
        throw new Error("Unable to load Razorpay checkout. Please try again.");
      }

      const orderData = await createProductOrder({
        patientName: patientName.trim(),
        phone: phone.trim(),
        email: email.trim() || undefined,
        shippingAddress: checkoutDetail.trim(),
        couponCode: appliedCoupon?.code,
        items,
      }).unwrap();

      const checkout = new window.Razorpay({
        key: orderData.key,
        amount: orderData.order.amount,
        currency: orderData.order.currency,
        name: "Dr BRC Clinic",
        description: "Dr BRC Clinic product purchase",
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
            const verification = await verifyProductPayment(response).unwrap();
            if (!verification.success) {
              throw new Error(
                verification.message || "Payment verification failed."
              );
            }

            dispatch(clearCart());
            toast.success("Product payment verified successfully.");
            router.push(
              `/payment-success?paymentId=${encodeURIComponent(
                response.razorpay_payment_id
              )}`
            );
          } catch (verificationError) {
            const message = getPaymentErrorMessage(
              verificationError,
              "Unable to verify your product payment."
            );
            setError(message);
            toast.error(message);
          } finally {
            setLoading(false);
          }
        },
      });

      checkout.on("payment.failed", (failure: { error?: { description?: string } }) => {
        const message =
          failure.error?.description || "Payment failed. Please try again.";
        setError(message);
        toast.error(message);
        setLoading(false);
      });

      checkout.open();
    } catch (checkoutError) {
      const message = getPaymentErrorMessage(
        checkoutError,
        "Unable to start product payment."
      );
      setError(message);
      toast.error(message);
      setLoading(false);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setError("");
          setIsOpen(true);
        }}
        className="mt-6 w-full rounded-lg bg-blue-700 py-3 font-semibold text-white transition hover:bg-blue-800"
      >
        {buttonLabel}
      </button>

      {isOpen &&
        createPortal(
        <div
          className="fixed inset-0 z-[100000] flex items-center justify-center bg-slate-950/70 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="product-checkout-title"
        >
          <form
            onSubmit={handleSubmit}
            className="max-h-[calc(100vh-2rem)] w-full max-w-md space-y-4 overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl"
          >
            <div className="flex items-start gap-2 ">
              <div className="flex-1 ">
                <h2
                  id="product-checkout-title"
                  className="text-xl font-bold text-[#102D50]"
                >
                  {checkoutTitle}
                </h2>
                <p className="mt-1 text-sm text-slate-600">
                  Enter your details to continue to secure payment.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                disabled={loading}
                aria-label="Close checkout"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-2xl leading-none text-slate-500 hover:bg-slate-100 disabled:opacity-50"
              >
                ×
              </button>
            </div>

            <label className="block text-sm font-medium text-slate-700">
              Full name
              <input
                type="text"
                value={patientName}
                onChange={(event) => setPatientName(event.target.value)}
                autoComplete="name"
                maxLength={100}
                required
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2.5 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
              />
            </label>

            <label className="block text-sm font-medium text-slate-700">
              Mobile number
              <input
                type="tel"
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
                autoComplete="tel"
                inputMode="numeric"
                pattern="[0-9]{10}"
                maxLength={10}
                required
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2.5 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
              />
            </label>

            <label className="block text-sm font-medium text-slate-700">
              Email (optional)
              <input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                autoComplete="email"
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2.5 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
              />
            </label>

            <label className="block text-sm font-medium text-slate-700">
              {isConsultation ? "Health Concern" : "Complete Address"}
              <textarea
                value={checkoutDetail}
                onChange={(event) => setCheckoutDetail(event.target.value)}
                autoComplete={isConsultation ? "off" : "street-address"}
                maxLength={500}
                rows={3}
                required
                placeholder={
                  isConsultation
                    ? "Briefly describe your main health concern"
                    : "House/flat, street, area, city, state and PIN code"
                }
                className="mt-1 w-full resize-y rounded-lg border border-slate-300 px-3 py-2.5 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
              />
            </label>

            {isMembership && (
              <div>
                <label className="block text-sm font-medium text-slate-700">
                  Coupon code
                  <div className="mt-1 flex gap-2">
                    <input
                      type="text"
                      value={couponInput}
                      onChange={(event) => {
                        setCouponInput(event.target.value);
                        setAppliedCoupon(null);
                        setCouponError("");
                      }}
                      maxLength={40}
                      autoCapitalize="characters"
                      className="min-w-0 flex-1 rounded-lg border border-slate-300 px-3 py-2.5 uppercase outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                      placeholder="Enter coupon code"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        const coupon = applyProductCoupon(
                          couponInput,
                          items.map((item) => item.productId)
                        );
                        setAppliedCoupon(coupon);
                        setCouponError(
                          coupon ? "" : "This coupon code is invalid."
                        );
                      }}
                      className="rounded-lg border border-blue-700 px-4 py-2 font-semibold text-blue-700 transition hover:bg-blue-50"
                    >
                      Apply
                    </button>
                  </div>
                </label>
                {couponError && (
                  <p role="alert" className="mt-2 text-sm text-red-700">
                    {couponError}
                  </p>
                )}
                {appliedCoupon && (
                  <p className="mt-2 text-sm font-medium text-green-700">
                    {appliedCoupon.code} applied: ₹
                    {appliedCoupon.originalPrice.toLocaleString("en-IN")} → ₹
                    {appliedCoupon.discountedPrice.toLocaleString("en-IN")}
                  </p>
                )}
              </div>
            )}

            {error && (
              <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-700">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-green-700 py-3 font-semibold text-white transition hover:bg-green-800 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Preparing secure payment..." : "Continue to Razorpay"}
            </button>
          </form>
        </div>,
        document.body
      )}
    </>
  );
}
