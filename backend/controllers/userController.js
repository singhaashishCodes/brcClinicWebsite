
const User = require("../models/User");

// CREATE CONTACT / APPOINTMENT
exports.createUser = async (req, res) => {
  try {
    const {
      formType,
      name,
      phone,
      email,
      message,
      bodyWeight,
      symptoms,
      address,
      city,
      state,
      pincode
    } = req.body;

    if (
      !["contact", "appointment"].includes(formType) ||
      !name ||
      !phone
    ) {
      return res.status(400).json({
        success: false,
        message: "Form type, name and phone are required"
      });
    }

    if (
      formType === "appointment" &&
      bodyWeight !== undefined &&
      (!Number.isFinite(Number(bodyWeight)) ||
        Number(bodyWeight) <= 0)
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid body weight"
      });
    }

    const user = await User.create({
      formType,
      name,
      phone,
      email,
      message,
      bodyWeight:
        bodyWeight !== undefined ? Number(bodyWeight) : undefined,
      symptoms,
      address,
      city,
      state,
      pincode
    });

    res.status(201).json({
      success: true,
      message: "Form submitted successfully",
      data: user
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Unable to submit form"
    });
  }
};

// GET ALL USERS - ADMIN
exports.getAllUsers = async (req, res) => {
  try {
    const page = Math.max(1, Number(req.query.page) || 1);
    const limit = Math.min(
      100,
      Math.max(1, Number(req.query.limit) || 10)
    );

    const filter = {};

    if (["contact", "appointment"].includes(req.query.formType)) {
      filter.formType = req.query.formType;
    }

    if (
      ["new", "contacted", "completed", "cancelled"]
        .includes(req.query.status)
    ) {
      filter.status = req.query.status;
    }

    const [users, total] = await Promise.all([
      User.find(filter)
        .sort({ createdAt: -1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .lean(),

      User.countDocuments(filter)
    ]);

    res.status(200).json({
      success: true,
      total,
      page,
      totalPages: Math.ceil(total / limit),
      data: users
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Unable to fetch users"
    });
  }
};

// GET USER BY ID - ADMIN
exports.getUserById = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    res.status(200).json({
      success: true,
      data: user
    });

  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Invalid user ID"
    });
  }
};

// UPDATE USER - ADMIN
exports.updateUser = async (req, res) => {
  try {
    const allowedFields = [
      "name",
      "phone",
      "email",
      "message",
      "bodyWeight",
      "symptoms",
      "status"
    ];

    const updates = {};

    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    }

    const user = await User.findByIdAndUpdate(
      req.params.id,
      { $set: updates },
      {
        new: true,
        runValidators: true
      }
    );

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "User updated successfully",
      data: user
    });

  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Unable to update user"
    });
  }
};

// DELETE USER - ADMIN
exports.deleteUser = async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "User deleted successfully"
    });

  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Invalid user ID"
    });
  }
};


// module.exports = {
//   createUser,
//   getAllUsers,
//   getUserById,
//   updateUser,
//   deleteUser
// };