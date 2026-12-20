"use client";

import Image from "next/image";
import QRCode from "qrcode";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { toast } from "./ToastProvider";

interface QrPaymentModalProps {
  planName: string;
  planPrice: string;
  patientName: string;
  qrPayload: string;
  trackingToken: string;
  onClose: () => void;
}

const WHATSAPP_NUMBER = "919256779372";
const API_URL = (
  process.env.NEXT_PUBLIC_API_URL || "https://brc-clinic-website-37r3.vercel.app/"
).replace(/\/$/, "");

type PaymentStatus = "pending" | "paid" | "failed";

export default function QrPaymentModal({
  planName,
  planPrice,
  patientName,
  qrPayload,
  trackingToken,
  onClose,
}: QrPaymentModalProps) {
  const [qrImage, setQrImage] = useState("");
  const [qrError, setQrError] = useState("");
  const [paymentStatus, setPaymentStatus] = useState<PaymentStatus>("pending");
  const [trackingError, setTrackingError] = useState("");
  const whatsappMessage = encodeURIComponent(
    `Hello, I have completed payment for ${planName} (${planPrice}). My name is ${patientName}. I am sending my payment screenshot here.`
  );
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappMessage}`;

  useEffect(() => {
    let active = true;

    QRCode.toDataURL(qrPayload, {
      width: 256,
      margin: 2,
      errorCorrectionLevel: "M",
    })
      .then((dataUrl) => {
        if (active) {
          setQrImage(dataUrl);
          setQrError("");
        }
      })
      .catch((error: unknown) => {
        console.error("Unable to generate UPI payment QR code.", error);
        if (active) {
          setQrError("Unable to generate the payment QR. Please try again.");
        }
      });

    return () => {
      active = false;
    };
  }, [qrPayload]);

  useEffect(() => {
    let active = true;

    const checkPaymentStatus = async (): Promise<boolean> => {
      try {
        const response = await fetch(
          `${API_URL}/api/payments/qr-payment/${encodeURIComponent(trackingToken)}`,
          { cache: "no-store" }
        );
        const result = (await response.json()) as {
          success: boolean;
          message?: string;
          payment?: { status: PaymentStatus };
        };

        if (!response.ok || !result.success || !result.payment) {
          throw new Error(result.message || "Unable to check payment status.");
        }

        if (!active) {
          return true;
        }

        setPaymentStatus(result.payment.status);
        setTrackingError("");

        if (result.payment.status === "paid") {
          toast.success("Your payment has been confirmed.");
          return true;
        }

        return result.payment.status === "failed";
      } catch (error) {
        if (active) {
          setTrackingError(
            error instanceof Error
              ? error.message
              : "Unable to check payment status."
          );
        }
        return false;
      }
    };

    const interval = setInterval(async () => {
      if (await checkPaymentStatus()) {
        clearInterval(interval);
      }
    }, 10000);

    void checkPaymentStatus().then((isComplete) => {
      if (isComplete) clearInterval(interval);
    });

    return () => {
      active = false;
      if (interval) clearInterval(interval);
    };
  }, [trackingToken]);

  if (typeof document === "undefined") {
    return null;
  }

  return createPortal(
    <div
      className="fixed inset-0 z-[100000] flex min-h-screen items-center justify-center overflow-y-auto bg-slate-950/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="qr-payment-title"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <section className="relative my-auto w-full max-w-md rounded-3xl bg-white p-6 text-center shadow-2xl sm:p-8">
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-2xl text-slate-600 transition hover:bg-slate-200"
          aria-label="Close QR payment instructions"
        >
          ×
        </button>

        <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-600">
          UPI QR payment
        </p>
        <h2
          id="qr-payment-title"
          className="mt-2 pr-6 text-2xl font-bold text-[#102D50]"
        >
          Scan to Pay
        </h2>
        <p className="mt-2 text-sm text-slate-600">
          {planName} · <span className="font-bold">{planPrice}</span>
        </p>

        <div className="mx-auto mt-5 flex min-h-64 w-full max-w-64 items-center justify-center rounded-2xl border border-slate-200 bg-slate-50 p-3">
          {qrError ? (
            <p role="alert" className="text-sm leading-6 text-red-600">
              {qrError}
            </p>
          ) : qrImage ? (
            <Image
              src={qrImage}
              alt={`UPI payment QR for ${planName}, ${planPrice}`}
              width={256}
              height={256}
              unoptimized
              className="h-auto w-full rounded-lg"
            />
          ) : (
            <p className="text-sm text-slate-600">Generating your payment QR…</p>
          )}
        </div>

        <div
          className={`mt-4 rounded-xl px-4 py-3 text-sm font-semibold ${
            paymentStatus === "paid"
              ? "bg-green-50 text-green-700"
              : paymentStatus === "failed"
                ? "bg-red-50 text-red-700"
                : "bg-amber-50 text-amber-800"
          }`}
          role="status"
          aria-live="polite"
        >
          Payment status: {paymentStatus === "pending" ? "Awaiting verification" : paymentStatus}
        </div>

        {trackingError && (
          <p role="alert" className="mt-2 text-xs text-red-600">
            {trackingError}
          </p>
        )}

        <div className="mt-4 rounded-2xl bg-blue-50 p-4 text-left text-sm leading-6 text-slate-700">
          <p className="font-bold text-[#102D50]">After payment</p>
          <p className="mt-1">
            Payment status will update after the clinic verifies the transfer.
            You can also send your payment screenshot on WhatsApp.
          </p>
        </div>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex w-full items-center justify-center rounded-full bg-green-600 px-5 py-3.5 font-bold text-white transition hover:bg-green-700"
        >
          Send screenshot on WhatsApp · 9256779372
        </a>
      </section>
    </div>,
    document.body
  );
}
