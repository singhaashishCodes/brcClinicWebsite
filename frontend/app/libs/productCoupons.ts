const PRODUCT_COUPONS = {
  BRC1000: {
    products: {
      "premium-health-membership": {
        originalPrice: 6000,
        discountedPrice: 4999,
      },
      "premium-health-membership-quarterly": {
        originalPrice: 3000,
        discountedPrice: 1999,
      },
    },
  },
} as const;

export function applyProductCoupon(
  code: string,
  productIds: string[]
): { code: string; originalPrice: number; discountedPrice: number } | null {
  const normalizedCode = code.trim().toUpperCase();
  const coupon = PRODUCT_COUPONS[normalizedCode as keyof typeof PRODUCT_COUPONS];

  if (!coupon) {
    return null;
  }

  const pricing = productIds
    .map(
      (productId) =>
        coupon.products[productId as keyof typeof coupon.products]
    )
    .find(Boolean);

  if (!pricing) {
    return null;
  }

  return {
    code: normalizedCode,
    originalPrice: pricing.originalPrice,
    discountedPrice: pricing.discountedPrice,
  };
}
