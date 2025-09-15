import express from "express";
import Task from "../models/taskModel.js";

const router = express.Router();

// @desc Create a task
// @route POST /api/tasks
router.post("/", async (req, res) => {
  try {
    const { title, description, status, dueDate } = req.body;

    if (!title || !description) {
      return res.status(400).json({ message: "Title and description are required" });
    }

    const task = await Task.create({
      title,
      description,
      status,
      dueDate,
    });

    res.status(201).json(task);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;