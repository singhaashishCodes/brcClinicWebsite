const PRODUCT_COUPONS = {
  BRC1000: {
    eligibleProductId: "premium-health-membership",
    discountedPrice: 5000,
  },
};

function applyProductCoupon(products, code) {
  if (!code) {
    return { products, couponCode: undefined };
  }

  if (typeof code !== "string") {
    return null;
  }

  const couponCode = code.trim().toUpperCase();
  const coupon = PRODUCT_COUPONS[couponCode];
  if (
    !coupon ||
    !products.some(
      (product) => product.productId === coupon.eligibleProductId
    )
  ) {
    return null;
  }

  return {
    products: products.map((product) =>
      product.productId === coupon.eligibleProductId
        ? { ...product, unitPrice: coupon.discountedPrice }
        : product
    ),
    couponCode,
  };
}

module.exports = { applyProductCoupon };
