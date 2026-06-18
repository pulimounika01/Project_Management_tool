const express = require("express");
const Project = require("../models/Project");

const router = express.Router();

// Create Project
router.post("/create", async (req, res) => {
  try {
    const { title, description } = req.body;

    const project = new Project({
      title,
      description
    });

    await project.save();

    res.status(201).json({
      message: "Project created successfully",
      project
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});

// Get All Projects
router.get("/", async (req, res) => {
  try {
    const projects = await Project.find();

    res.status(200).json(projects);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});

module.exports = router;