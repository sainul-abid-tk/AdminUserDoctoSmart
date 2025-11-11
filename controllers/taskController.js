const Task = require("../models/taskModel");

// Create Task
const createTask = async (req, res) => {
  try {
    const assignedTo = req.body.assignedTo || req.user._id; // default to current user

    const task = await Task.create({
      title: req.body.title,
      description: req.body.description,
      status: req.body.status || "Pending",
      assignedTo,
      createdBy: req.user._id,
    });

    res.status(201).json({
      message: "Task created successfully",
      task,
    });
  } catch (error) {
    console.error("Error creating task:", error);
    res.status(500).json({ message: error.message });
  }
};

// Get All Tasks (Admin only)
const getAllTasks = async (req, res) => {
  try {
    const tasks = await Task.find()
      .populate("assignedTo", "name email role")
      .populate("createdBy", "name email role");

    res.json(tasks);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get My Tasks (User) OR All if Admin
const getMyTasks = async (req, res) => {
  try {
    if (req.user.role === "admin") {
      // ✅ Admin sees all tasks
      const tasks = await Task.find()
        .populate("assignedTo", "name email role")
        .populate("createdBy", "name email role");
      return res.status(200).json(tasks);
    }

    // ✅ Regular users see only tasks assigned to them
    const tasks = await Task.find({ assignedTo: req.user._id })
      .populate("assignedTo", "name email role")
      .populate("createdBy", "name email role");

    res.status(200).json(tasks);
  } catch (error) {
    console.error("Error fetching tasks:", error);
    res.status(500).json({ message: error.message });
  }
};


// ✅ Get Single Task (User or Admin)
const getOneTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id)
      .populate("assignedTo", "name email role")
      .populate("createdBy", "name email role");

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    // Safely check assignedTo and createdBy before accessing _id
    const assignedToId = task.assignedTo?._id?.toString();
    const createdById = task.createdBy?._id?.toString();
    const userId = req.user._id.toString();

    // Restrict access if not admin and not owner/assignee
    if (
      req.user.role !== "admin" &&
      assignedToId !== userId &&
      createdById !== userId
    ) {
      return res.status(403).json({ message: "Access denied" });
    }

    res.status(200).json(task);
  } catch (error) {
    console.error("Error fetching single task:", error);
    res.status(500).json({ message: error.message });
  }
};


// Update Task (Admin can edit any, user only own)
const updateTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) return res.status(404).json({ message: "Task not found" });

    const userId = req.user._id.toString();
    const assignedToId = task.assignedTo ? task.assignedTo.toString() : null;

    // ✅ Restrict non-admin users to their own tasks only
    if (req.user.role !== "admin" && assignedToId !== userId) {
      return res.status(403).json({ message: "Access denied" });
    }

    const updated = await Task.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    res.status(200).json({
      message: "Task updated successfully",
      task: updated,
    });
  } catch (error) {
    console.error("Error updating task:", error);
    res.status(500).json({ message: error.message });
  }
};


// Delete Task (Admin can delete any, user only own)
const deleteTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) return res.status(404).json({ message: "Task not found" });

    if (req.user.role !== "admin" && task.assignedTo.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Access denied" });
    }

    await task.deleteOne();
    res.json({ message: "Task deleted successfully" });
  } catch (error) {
    console.error("Error deleting task:", error);
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createTask,
  getAllTasks,
  getMyTasks,
  getOneTask, // ✅ newly added
  updateTask,
  deleteTask,
};
