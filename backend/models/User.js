
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    formType: {
      type: String,
      enum: ["contact", "appointment"],
      required: true
    },

    name: {
      type: String,
      required: true,
      trim: true
    },

    phone: {
      type: String,
      required: true,
      trim: true
    },

    email: {
      type: String,
      lowercase: true,
      trim: true
    },

    message: {
      type: String,
      trim: true
    },

    bodyWeight: {
      type: Number,
      min: 0
    },

    symptoms: {
      type: String,
      trim: true
    },

    // Optional address fields
    address: {
      type: String,
      trim: true,
      default: ""
    },

    city: {
      type: String,
      trim: true,
      default: ""
    },

    state: {
      type: String,
      trim: true,
      default: ""
    },

    pincode: {
      type: String,
      trim: true,
      default: ""
    },

    status: {
      type: String,
      enum: ["new", "contacted", "completed", "cancelled"],
      default: "new"
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("User", userSchema);
