import { apiSlice } from "./apiSlice";

export interface CreatePaymentOrderRequest {
  patientName: string;
  phone: string;
  email?: string;
  planId: string;
  healthInfo?: {
    age: number;
    gender: string;
    healthConcern: string;
    bodyWeight: number;
  };
}

export interface CreatePaymentOrderResponse {
  success: boolean;
  message?: string;
  key: string;
  order: {
    id: string;
    amount: number;
    currency: string;
  };
}

export interface CreateQrPaymentResponse {
  success: boolean;
  message?: string;
  qrPayload: string;
  trackingToken: string;
  payment: {
    id: string;
    planName: string;
    amount: number;
    currency: string;
    status: string;
  };
}

export interface CreateProductOrderRequest {
  patientName: string;
  phone: string;
  email?: string;
  shippingAddress: string;
  couponCode?: string;
  items: Array<{
    productId: string;
    quantity: number;
  }>;
}

export interface CreateProductOrderResponse {
  success: boolean;
  message?: string;
  key: string;
  order: {
    id: string;
    amount: number;
    currency: string;
  };
  paymentRecordId: string;
}

export interface VerifyPaymentRequest {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
}

export interface VerifyPaymentResponse {
  success: boolean;
  pending?: boolean;
  message?: string;
  payment?: {
    id: string;
    planName: string;
    duration: number;
    amount: number;
    status: string;
  };
}

const API_URL = (
  process.env.NEXT_PUBLIC_API_URL || "https://brc-clinic-website-37r3.vercel.app"
).replace(/\/$/, "");

const paymentApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    createPaymentOrder: builder.mutation<
      CreatePaymentOrderResponse,
      CreatePaymentOrderRequest
    >({
      query: (body) => ({
        url: `${API_URL}/api/payments/create-order`,
        method: "POST",
        body,
      }),
    }),
    createQrPayment: builder.mutation<
      CreateQrPaymentResponse,
      CreatePaymentOrderRequest & {
        healthInfo: NonNullable<CreatePaymentOrderRequest["healthInfo"]>;
      }
    >({
      query: (body) => ({
        url: `${API_URL}/api/payments/qr-payment`,
        method: "POST",
        body,
      }),
    }),
    createProductOrder: builder.mutation<
      CreateProductOrderResponse,
      CreateProductOrderRequest
    >({
      query: (body) => ({
        url: `${API_URL}/api/payments/products/create-order`,
        method: "POST",
        body,
      }),
    }),
    verifyProductPayment: builder.mutation<
      VerifyPaymentResponse,
      VerifyPaymentRequest
    >({
      query: (body) => ({
        url: `${API_URL}/api/payments/products/verify-payment`,
        method: "POST",
        body,
      }),
    }),
    verifyPayment: builder.mutation<
      VerifyPaymentResponse,
      VerifyPaymentRequest
    >({
      query: (body) => ({
        url: `${API_URL}/api/payments/verify-payment`,
        method: "POST",
        body,
      }),
    }),
  }),
});

export function getPaymentErrorMessage(
  error: unknown,
  fallback: string
): string {
  if (typeof error !== "object" || error === null) {
    return fallback;
  }

  if ("data" in error && typeof error.data === "object" && error.data !== null) {
    const data = error.data;
    if ("message" in data && typeof data.message === "string") {
      return data.message;
    }
  }

  if ("error" in error && typeof error.error === "string") {
    return error.error;
  }

  return fallback;
}

export const {
  useCreatePaymentOrderMutation,
  useCreateQrPaymentMutation,
  useCreateProductOrderMutation,
  useVerifyProductPaymentMutation,
  useVerifyPaymentMutation,
} = paymentApi;
