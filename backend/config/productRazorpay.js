const Razorpay = require("razorpay");

let client;

function getProductRazorpay() {
  const keyId = process.env.PRODUCT_RAZORPAY_KEY_ID;
  const keySecret = process.env.PRODUCT_RAZORPAY_KEY_SECRET;
  const isPlaceholder = (value) =>
    !value ||
    value.toLowerCase().includes("xxxxxxxx") ||
    value.toLowerCase().includes("your_");

  if (
    isPlaceholder(keyId) ||
    isPlaceholder(keySecret)
  ) {
    return null;
  }

  if (!client) {
    client = new Razorpay({
      key_id: keyId,
      key_secret: keySecret,
    });
  }

  return { client, keyId, keySecret };
}

module.exports = getProductRazorpay;
