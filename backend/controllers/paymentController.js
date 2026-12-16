
const crypto = require("crypto");

const razorpay = require("../config/razorpay");
const Payment = require("../models/Payment");

// Fixed plans: Never accept price from frontend
const PLANS = {
  starter: {
    name: "Starter Care Plan",
    duration: 15,
    amount: 4000,
  },

  guided: {
    name: "Guided Care Plan",
    duration: 30,
    amount: 7500,
  },

  mid: {
    name: "Mid Care Plan",
    duration: 60,
    amount: 13000,
  },

  complete: {
    name: "Complete Care Plan",
    duration: 90,
    amount: 18000,
  },
};


// 1. CREATE RAZORPAY ORDER

exports.createOrder = async (req, res) => {
  try {
    const razorpayKeyId = process.env.RAZORPAY_KEY_ID;
    const razorpayKeySecret = process.env.RAZORPAY_KEY_SECRET;
    const placeholderKey =
      !razorpayKeyId ||
      razorpayKeyId.includes("xxxxxxxx") ||
      razorpayKeyId === "rzp_test_1a2b3c4d5e6f7g8h9i0j";
    const placeholderSecret =
      !razorpayKeySecret ||
      razorpayKeySecret.includes("xxxxxxxx") ||
      razorpayKeySecret === "rzp_test_1a2b3c4d5e6f7g8h9i0j";

    if (placeholderKey || placeholderSecret) {
      return res.status(503).json({
        success: false,
        message:
          "Razorpay is not configured. Add valid RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET values to backend/.env.",
      });
    }

    const {
      patientName,
      phone,
      email,
      planId,
      healthInfo,
    } = req.body;

    if (!patientName || !phone || !planId) {
      return res.status(400).json({
        success: false,
        message: "Name, phone and plan are required",
      });
    }

    const plan = PLANS[planId];

    if (!plan) {
      return res.status(400).json({
        success: false,
        message: "Invalid treatment plan",
      });
    }

    if (healthInfo) {
      const { age, gender, healthConcern, bodyWeight } = healthInfo;
      const allowedGenders = [
        "female",
        "male",
        "other",
        "prefer_not_to_say",
      ];

      if (
        !Number.isInteger(Number(age)) ||
        Number(age) < 1 ||
        Number(age) > 120 ||
        !allowedGenders.includes(gender) ||
        typeof healthConcern !== "string" ||
        !healthConcern.trim() ||
        healthConcern.trim().length > 1000 ||
        !Number.isFinite(Number(bodyWeight)) ||
        Number(bodyWeight) < 1 ||
        Number(bodyWeight) > 500
      ) {
        return res.status(400).json({
          success: false,
          message: "Valid age, gender, health concern and body weight are required",
        });
      }
    }

    // Create order on Razorpay
    const razorpayOrder = await razorpay.orders.create({
      amount: plan.amount * 100,
      currency: "INR",
      receipt: `clinic_${Date.now()}`,
      notes: {
        patientName,
        phone,
        planId,
      },
    });

    // Save pending payment in MongoDB
    const payment = await Payment.create({
      patientName,
      phone,
      email,
      healthInfo,
      planId,
      planName: plan.name,
      duration: plan.duration,
      amount: plan.amount,
      razorpayOrderId: razorpayOrder.id,
      paymentStatus: "pending",
    });

    return res.status(201).json({
      success: true,
      message: "Order created successfully",

      key: process.env.RAZORPAY_KEY_ID,

      order: {
        id: razorpayOrder.id,
        amount: razorpayOrder.amount,
        currency: razorpayOrder.currency,
      },

      paymentRecordId: payment._id,
    });

  } catch (error) {
    console.error("Create Order Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to create payment order",
    });
  }
};


// 2. VERIFY PAYMENT

exports.verifyPayment = async (req, res) => {
  try {
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
    } = req.body;

    if (
      !razorpay_order_id ||
      !razorpay_payment_id ||
      !razorpay_signature
    ) {
      return res.status(400).json({
        success: false,
        message: "Payment details are incomplete",
      });
    }

    // Find the original order in MongoDB
    const payment = await Payment.findOne({
      razorpayOrderId: razorpay_order_id,
    });

    if (!payment) {
      return res.status(404).json({
        success: false,
        message: "Payment order not found",
      });
    }

    // Verify using order ID stored in our database
    const generatedSignature = crypto
      .createHmac(
        "sha256",
        process.env.RAZORPAY_KEY_SECRET
      )
      .update(
        payment.razorpayOrderId +
        "|" +
        razorpay_payment_id
      )
      .digest("hex");

    const received = Buffer.from(razorpay_signature, "hex");
    const generated = Buffer.from(generatedSignature, "hex");

    const isAuthentic =
      received.length === generated.length &&
      crypto.timingSafeEqual(received, generated);

    if (!isAuthentic) {
      return res.status(400).json({
        success: false,
        message: "Invalid payment signature",
      });
    }

    // Fetch actual payment details from Razorpay
    const razorpayPayment =
      await razorpay.payments.fetch(razorpay_payment_id);

    // Check all important payment details
    if (
      razorpayPayment.order_id !== payment.razorpayOrderId ||
      razorpayPayment.amount !== payment.amount * 100 ||
      razorpayPayment.currency !== "INR"
    ) {
      return res.status(400).json({
        success: false,
        message: "Payment details do not match",
      });
    }

    if (razorpayPayment.status !== "captured") {
      return res.status(200).json({
        success: false,
        pending: true,
        message: "Payment is not captured yet",
      });
    }

    // Update MongoDB
    payment.razorpayPaymentId = razorpay_payment_id;
    payment.paymentStatus = "paid";

    await payment.save();

    return res.status(200).json({
      success: true,
      message: "Payment verified successfully",
      payment: {
        id: payment._id,
        planName: payment.planName,
        duration: payment.duration,
        amount: payment.amount,
        status: payment.paymentStatus,
      },
    });

  } catch (error) {
    console.error("Verify Payment Error:", error);

    return res.status(500).json({
      success: false,
      message: "Payment verification failed",
    });
  }
};

exports.getAllPayments = async (req, res) => {
  try {
    const page = Math.max(1, Number(req.query.page) || 1);
    const limit = Math.min(100, Math.max(1, Number(req.query.limit) || 10));

    const [payments, total] = await Promise.all([
      Payment.find()
        .select("-__v")
        .sort({ createdAt: -1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .lean(),
      Payment.countDocuments(),
    ]);

    return res.status(200).json({
      success: true,
      total,
      page,
      totalPages: Math.ceil(total / limit),
      payments,
    });
  } catch (error) {
    console.error("Get Payments Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to retrieve payment records",
    });
  }
};
