
const express = require("express");
const router = express.Router();

const {
  registerAdmin,
  loginAdmin,
  getAdminProfile,
  logoutAdmin
} = require("../controllers/adminController");
const {
  getAllPayments,
  updateQrPaymentStatus,
} = require("../controllers/paymentController");

const { protect } = require("../middleware/authMiddleware");

// Public routes
router.post("/register", registerAdmin);
router.post("/login", loginAdmin);
router.post("/logout", logoutAdmin);

// Protected routes
router.get("/profile", protect, getAdminProfile);
router.get("/payments", protect, getAllPayments);
router.patch("/payments/:paymentId/qr-status", protect, updateQrPaymentStatus);

module.exports = router;
