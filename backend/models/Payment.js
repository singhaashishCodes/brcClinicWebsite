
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
      required: true,
      enum: [
        "starter",
        "guided",
        "mid",
        "complete",
      ],
    },

    planName: {
      type: String,
      required: true,
    },

    duration: {
      type: Number,
      required: true,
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
      required: true,
      unique: true,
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
