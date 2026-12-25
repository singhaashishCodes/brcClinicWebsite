const PRODUCT_COUPONS = {
  BRC1000: {
    eligibleProductId: "premium-health-membership",
    originalPrice: 6000,
    discountedPrice: 5000,
  },
} as const;

export function applyProductCoupon(
  code: string,
  productIds: string[]
): { code: string; originalPrice: number; discountedPrice: number } | null {
  const normalizedCode = code.trim().toUpperCase();
  const coupon = PRODUCT_COUPONS[normalizedCode as keyof typeof PRODUCT_COUPONS];

  if (!coupon || !productIds.includes(coupon.eligibleProductId)) {
    return null;
  }

  return {
    code: normalizedCode,
    originalPrice: coupon.originalPrice,
    discountedPrice: coupon.discountedPrice,
  };
}
