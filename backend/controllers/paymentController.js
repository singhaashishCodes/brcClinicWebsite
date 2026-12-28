const crypto = require("crypto");

const razorpay = require("../config/razorpay");
const getProductRazorpay = require("../config/productRazorpay");
const Payment = require("../models/Payment");
const { applyProductCoupon } = require("../utils/productCoupons");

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
    amount: 6500,
  },

  complete: {
    name: "Complete Care Plan",
    duration: 60,
    amount: 11500,
  },
   essential: {
    name: "Essential Care Plan",
    duration: 5,
    amount: 1600,
  },
};

const PRODUCTS = {
  "detox-kadha": {
    name: "Detox Kadha",
    amount: 499,
  },
  "neem-powder": {
    name: "Neem Leaves Powder",
    amount: 499,
  },
   "doctor-consultation": {
    name: "Doctor Consultation",
    amount: 299,
  },
   "premium-health-membership": {
     name: "Premium Health Membership (Annual)",
     amount: 6000,
   },
   "premium-health-membership-quarterly": {
     name: "Premium Health Membership (Quarterly)",
     amount: 3000,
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

exports.createQrPayment = async (req, res) => {
  try {
    const { patientName, phone, email, planId, healthInfo } = req.body;

    if (
      typeof patientName !== "string" ||
      !patientName.trim() ||
      typeof phone !== "string" ||
      !phone.trim() ||
      !planId
    ) {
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

    if (
      !healthInfo ||
      !Number.isInteger(Number(healthInfo.age)) ||
      Number(healthInfo.age) < 1 ||
      Number(healthInfo.age) > 120 ||
      !["female", "male", "other", "prefer_not_to_say"].includes(
        healthInfo.gender
      ) ||
      typeof healthInfo.healthConcern !== "string" ||
      !healthInfo.healthConcern.trim() ||
      healthInfo.healthConcern.trim().length > 1000 ||
      !Number.isFinite(Number(healthInfo.bodyWeight)) ||
      Number(healthInfo.bodyWeight) < 1 ||
      Number(healthInfo.bodyWeight) > 500
    ) {
      return res.status(400).json({
        success: false,
        message: "Valid health information is required",
      });
    }

    const trackingToken = crypto.randomBytes(32).toString("hex");
    const paymentReference = `BRC${Date.now()}${crypto
      .randomBytes(4)
      .toString("hex")}`;
    const vpa = process.env.UPI_VPA || "7355418850@hdfc";
    const payeeName = process.env.UPI_PAYEE_NAME || "Dr Biswaroop Clinic";

    const payment = await Payment.create({
      patientName: patientName.trim(),
      phone: phone.trim(),
      email: typeof email === "string" ? email.trim() : undefined,
      healthInfo: {
        age: Number(healthInfo.age),
        gender: healthInfo.gender,
        healthConcern: healthInfo.healthConcern.trim(),
        bodyWeight: Number(healthInfo.bodyWeight),
      },
      planId,
      planName: plan.name,
      duration: plan.duration,
      amount: plan.amount,
      razorpayOrderId: `upi_${paymentReference}`,
      paymentMethod: "upi_qr",
      trackingToken,
      paymentStatus: "pending",
    });

    const qrPayload = new URLSearchParams({
      pa: vpa,
      pn: payeeName,
      am: plan.amount.toFixed(2),
      cu: "INR",
      tn: `${plan.name} ${paymentReference}`,
      tr: paymentReference,
    }).toString();

    return res.status(201).json({
      success: true,
      message: "UPI payment record created",
      qrPayload: `upi://pay?${qrPayload}`,
      trackingToken,
      payment: {
        id: payment._id,
        planName: payment.planName,
        amount: payment.amount,
        currency: payment.currency,
        status: payment.paymentStatus,
      },
    });
  } catch (error) {
    console.error("Create QR Payment Error:", error);
    return res.status(500).json({
      success: false,
      message: "Unable to create UPI payment record",
    });
  }
};

exports.getQrPaymentStatus = async (req, res) => {
  try {
    const payment = await Payment.findOne({
      trackingToken: req.params.trackingToken,
      paymentMethod: "upi_qr",
    })
      .select("planName amount currency paymentStatus")
      .lean();

    if (!payment) {
      return res.status(404).json({
        success: false,
        message: "Payment record not found",
      });
    }

    return res.status(200).json({
      success: true,
      payment: {
        planName: payment.planName,
        amount: payment.amount,
        currency: payment.currency,
        status: payment.paymentStatus,
      },
    });
  } catch (error) {
    console.error("Get QR Payment Status Error:", error);
    return res.status(500).json({
      success: false,
      message: "Unable to retrieve payment status",
    });
  }
};

exports.updateQrPaymentStatus = async (req, res) => {
  try {
    const { status } = req.body;

    if (!["paid", "failed"].includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Status must be paid or failed",
      });
    }

    const payment = await Payment.findOneAndUpdate(
      { _id: req.params.paymentId, paymentMethod: "upi_qr" },
      { paymentStatus: status },
      { new: true, runValidators: true }
    ).select("planName amount paymentStatus");

    if (!payment) {
      return res.status(404).json({
        success: false,
        message: "UPI payment record not found",
      });
    }

    return res.status(200).json({
      success: true,
      payment: {
        id: payment._id,
        planName: payment.planName,
        amount: payment.amount,
        status: payment.paymentStatus,
      },
    });
  } catch (error) {
    console.error("Update QR Payment Status Error:", error);
    return res.status(500).json({
      success: false,
      message: "Unable to update payment status",
    });
  }
};

exports.createProductOrder = async (req, res) => {
  try {
    const productRazorpay = getProductRazorpay();
    if (!productRazorpay) {
      return res.status(503).json({
        success: false,
        message:
          "Product payments are not configured. Set PRODUCT_RAZORPAY_KEY_ID and PRODUCT_RAZORPAY_KEY_SECRET in backend/.env.",
      });
    }

    const {
      patientName,
      phone,
      email,
      shippingAddress,
      couponCode,
      items,
    } = req.body;
    if (
      typeof patientName !== "string" ||
      !patientName.trim() ||
      typeof phone !== "string" ||
      !/^\d{10}$/.test(phone.trim()) ||
      typeof shippingAddress !== "string" ||
      !shippingAddress.trim() ||
      shippingAddress.trim().length > 500 ||
      !Array.isArray(items) ||
      items.length === 0 ||
      items.length > 20
    ) {
      return res.status(400).json({
        success: false,
        message: "Valid customer details and cart items are required",
      });
    }

    const products = [];
    for (const item of items) {
      const product =
        item && typeof item.productId === "string"
          ? PRODUCTS[item.productId]
          : null;

      if (
        !product ||
        !Number.isInteger(item.quantity) ||
        item.quantity < 1 ||
        item.quantity > 20
      ) {
        return res.status(400).json({
          success: false,
          message: "The cart contains an invalid product or quantity",
        });
      }

      products.push({
        productId: item.productId,
        name: product.name,
        quantity: item.quantity,
        unitPrice: product.amount,
      });
    }

    const couponResult = applyProductCoupon(products, couponCode);
    if (!couponResult) {
      return res.status(400).json({
        success: false,
        message: "The coupon code is invalid or does not apply to these products.",
      });
    }

    const pricedProducts = couponResult.products;
    const amount = pricedProducts.reduce(
      (total, product) => total + product.unitPrice * product.quantity,
      0
    );
    const productNames = pricedProducts
      .map((product) => product.name)
      .join(", ");
    const order = await productRazorpay.client.orders.create({
      amount: amount * 100,
      currency: "INR",
      receipt: `product_${Date.now()}`,
      notes: {
        patientName: patientName.trim(),
        phone: phone.trim(),
        products: productNames.slice(0, 250),
        ...(couponResult.couponCode
          ? { couponCode: couponResult.couponCode }
          : {}),
      },
    });

    const payment = await Payment.create({
      patientName: patientName.trim(),
      phone: phone.trim(),
      email: typeof email === "string" ? email.trim() : undefined,
      shippingAddress: shippingAddress.trim(),
      planId: "product_purchase",
      recordType: "product",
      gatewayAccount: "products",
      planName: productNames,
      products: pricedProducts,
      couponCode: couponResult.couponCode,
      amount,
      razorpayOrderId: order.id,
      paymentStatus: "pending",
    });

    return res.status(201).json({
      success: true,
      message: "Product payment order created",
      key: productRazorpay.keyId,
      order: {
        id: order.id,
        amount: order.amount,
        currency: order.currency,
      },
      paymentRecordId: payment._id,
    });
  } catch (error) {
    console.error("Create Product Order Error:", error);
    return res.status(500).json({
      success: false,
      message: "Unable to create product payment order",
    });
  }
};

// 2. VERIFY PAYMENT

async function verifyPaymentForAccount(
  req,
  res,
  { paymentGateway, keySecret, recordType, errorLabel }
) {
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

    const isProductPayment =
      payment.recordType === "product" ||
      payment.planId === "product_purchase";
    if (isProductPayment !== (recordType === "product")) {
      return res.status(404).json({
        success: false,
        message: "Payment order not found",
      });
    }

    // Verify using order ID stored in our database
    const generatedSignature = crypto
      .createHmac(
        "sha256",
        keySecret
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
    const razorpayPayment = await paymentGateway.payments.fetch(
      razorpay_payment_id
    );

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
    console.error(`${errorLabel} Error:`, error);

    return res.status(500).json({
      success: false,
      message: "Payment verification failed",
    });
  }
}

exports.verifyPayment = (req, res) =>
  verifyPaymentForAccount(req, res, {
    paymentGateway: razorpay,
    keySecret: process.env.RAZORPAY_KEY_SECRET,
    recordType: "care_plan",
    errorLabel: "Verify Payment",
  });

exports.verifyProductPayment = (req, res) => {
  const productRazorpay = getProductRazorpay();
  if (!productRazorpay) {
    return res.status(503).json({
      success: false,
      message:
        "Product payments are not configured. Set PRODUCT_RAZORPAY_KEY_ID and PRODUCT_RAZORPAY_KEY_SECRET in backend/.env.",
    });
  }

  return verifyPaymentForAccount(req, res, {
    paymentGateway: productRazorpay.client,
    keySecret: productRazorpay.keySecret,
    recordType: "product",
    errorLabel: "Verify Product Payment",
  });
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
