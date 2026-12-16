
const express = require("express");
const router = express.Router();

const {
  createUser,
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser
} = require("../controllers/userController");

const { protect } = require("../middleware/authMiddleware");

// Public website form APIs
router.post("/contact", (req, res, next) => {
  req.body.formType = "contact";
  next();
}, createUser);

router.post("/appointment", (req, res, next) => {
  req.body.formType = "appointment";
  next();
}, createUser);

// Protected admin dashboard APIs
router.get("/", protect, getAllUsers);
router.get("/:id", protect, getUserById);
router.put("/:id", protect, updateUser);
router.delete("/:id", protect, deleteUser);

module.exports = router;
