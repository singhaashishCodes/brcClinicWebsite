
const express = require("express");

const router = express.Router();

const {
  createOrder,
  createQrPayment,
  createProductOrder,
  getQrPaymentStatus,
  verifyPayment,
  verifyProductPayment,
} = require("../controllers/paymentController");

// Create payment order
router.post("/create-order", createOrder);

// Create and track a UPI QR payment
router.post("/qr-payment", createQrPayment);
router.get("/qr-payment/:trackingToken", getQrPaymentStatus);

// Product orders use a separate Razorpay account from care plans.
router.post("/products/create-order", createProductOrder);
router.post("/products/verify-payment", verifyProductPayment);

// Verify payment
router.post("/verify-payment", verifyPayment);

module.exports = router;
