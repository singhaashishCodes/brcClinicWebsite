
const mongoose = require("mongoose");

const paymentSchema = new mongoose.Schema(
  {
    patientName: {
      type: String,
      required: true,
      trim: true,
    },

    phone: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      trim: true,
      lowercase: true,
    },

    shippingAddress: {
      type: String,
      trim: true,
      maxlength: 500,
    },

    healthInfo: {
      age: {
        type: Number,
        min: 1,
        max: 120,
      },
      gender: {
        type: String,
        enum: ["female", "male", "other", "prefer_not_to_say"],
      },
      healthConcern: {
        type: String,
        trim: true,
        maxlength: 1000,
      },
      bodyWeight: {
        type: Number,
        min: 1,
        max: 500,
      },
    },

    planId: {
      type: String,
      enum: [
        "starter",
        "guided",
        "mid",
        "complete",
        "product_purchase",
        "essential"
      ],
    },

    recordType: {
      type: String,
      enum: ["care_plan", "product"],
      default: "care_plan",
    },

    gatewayAccount: {
      type: String,
      enum: ["clinic", "products"],
      default: "clinic",
    },

    products: [
      {
        productId: {
          type: String,
          required: true,
        },
        name: {
          type: String,
          required: true,
        },
        quantity: {
          type: Number,
          required: true,
          min: 1,
        },
        unitPrice: {
          type: Number,
          required: true,
          min: 1,
        },
      },
    ],

    couponCode: {
      type: String,
      trim: true,
    },

    planName: {
      type: String,
      required: true,
    },

    duration: {
      type: Number,
    },

    amount: {
      type: Number,
      required: true,
    },

    currency: {
      type: String,
      default: "INR",
    },

    razorpayOrderId: {
      type: String,
      required: false,
      unique: true,
    },

    paymentMethod: {
      type: String,
      enum: ["razorpay", "upi_qr"],
      default: "razorpay",
    },

    trackingToken: {
      type: String,
      unique: true,
      sparse: true,
    },

    razorpayPaymentId: {
      type: String,
      default: null,
    },

    paymentStatus: {
      type: String,
      enum: [
        "pending",
        "paid",
        "failed",
      ],
      default: "pending",
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model(
  "Payment",
  paymentSchema
);
