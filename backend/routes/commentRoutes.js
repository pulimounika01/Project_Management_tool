const express = require("express");
const Comment = require("../models/Comment");

const router = express.Router();

// Create Comment
router.post("/create", async (req, res) => {
  try {
    const { text, task } = req.body;

    const comment = new Comment({
      text,
      task
    });

    await comment.save();

    res.status(201).json({
      message: "Comment added successfully",
      comment
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});

// Get All Comments
router.get("/", async (req, res) => {
  try {

    const comments = await Comment.find()
      .populate("task");

    res.status(200).json(comments);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});

module.exports = router;