const express = require("express");
const router = express.Router();
const { getAllNonAdminUsers } = require("../controllers/userController");
const { protect } = require("../middlewares/authMiddleware");

// ✅ Admin only route to list users
router.get("/non-admins", protect, getAllNonAdminUsers);

module.exports = router;
