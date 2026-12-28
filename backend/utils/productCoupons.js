const PRODUCT_COUPONS = {
  BRC1000: {
    products: {
      "premium-health-membership": {
        discountedPrice: 4999,
      },
      "premium-health-membership-quarterly": {
        discountedPrice: 1999,
      },
    },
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
  if (!coupon) {
    return null;
  }

  const eligibleProductIds = Object.keys(coupon.products);
  if (!products.some((product) => eligibleProductIds.includes(product.productId))) {
    return null;
  }

  return {
    products: products.map((product) =>
      coupon.products[product.productId]
        ? {
            ...product,
            unitPrice: coupon.products[product.productId].discountedPrice,
          }
        : product
    ),
    couponCode,
  };
}

module.exports = { applyProductCoupon };
