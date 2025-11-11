const express = require("express");
const router = express.Router();
const {
  createTask,
  getAllTasks,
  getMyTasks,
  getOneTask,
  updateTask,
  deleteTask,
} = require("../controllers/taskController");
const { protect } = require("../middlewares/authMiddleware");

// Routes
router.post("/", protect, createTask);
router.get("/my", protect, getMyTasks); // Admin auto-gets all
router.get("/all", protect, getAllTasks); // Optional explicit admin route
router.get("/:id", protect, getOneTask); // ✅ get single task
router.put("/:id", protect, updateTask);
router.delete("/:id", protect, deleteTask);

module.exports = router;
