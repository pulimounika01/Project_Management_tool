const express = require("express");
const Task = require("../models/Task");

const router = express.Router();

// Create Task
router.post("/create", async (req, res) => {
  try {
    const {
      title,
      description,
      project
    } = req.body;

    const task = new Task({
      title,
      description,
      project
    });

    await task.save();

    res.status(201).json({
      message: "Task created successfully",
      task
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});

// Get All Tasks
router.get("/", async (req, res) => {
  try {
    const tasks = await Task.find()
      .populate("project")
      .populate("assignedTo");

    res.status(200).json(tasks);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});

// Update Task Status
router.put("/status/:id", async (req, res) => {
  try {
    const { status } = req.body;

    const task = await Task.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    res.status(200).json({
      message: "Task status updated successfully",
      task
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});

// Assign Task to User
router.put("/assign/:id", async (req, res) => {
  try {
    const { assignedTo } = req.body;

    const task = await Task.findByIdAndUpdate(
      req.params.id,
      { assignedTo },
      { new: true }
    );

    res.status(200).json({
      message: "Task assigned successfully",
      task
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});

// Delete Task
router.delete("/:id", async (req, res) => {
  try {

    await Task.findByIdAndDelete(req.params.id);

    res.status(200).json({
      message: "Task deleted successfully"
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});

module.exports = router;