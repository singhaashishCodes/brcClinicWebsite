
const express = require("express");
const router = express.Router();

const {
  registerAdmin,
  loginAdmin,
  getAdminProfile,
  logoutAdmin
} = require("../controllers/adminController");
const { getAllPayments } = require("../controllers/paymentController");

const { protect } = require("../middleware/authMiddleware");

// Public routes
router.post("/register", registerAdmin);
router.post("/login", loginAdmin);
router.post("/logout", logoutAdmin);

// Protected routes
router.get("/profile", protect, getAdminProfile);
router.get("/payments", protect, getAllPayments);

module.exports = router;
