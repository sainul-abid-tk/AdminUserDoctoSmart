// controllers/userController.js
const User = require("../models/userModel");

// ✅ Get all users except admins
const getAllNonAdminUsers = async (req, res) => {
  try {
    const users = await User.find({ role: { $ne: "admin" } })
      .select("_id name email role");

    res.status(200).json(users);
  } catch (error) {
    console.error("Error fetching users:", error);
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getAllNonAdminUsers };
