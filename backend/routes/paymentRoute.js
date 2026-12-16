
const express = require("express");

const router = express.Router();

const {
  createOrder,
  verifyPayment,
} = require("../controllers/paymentController");

// Create payment order
router.post("/create-order", createOrder);

// Verify payment
router.post("/verify-payment", verifyPayment);

module.exports = router;
