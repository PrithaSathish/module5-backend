import Task from "../models/Task.js";

// GET /api/tasks - get current user's tasks
export const getTasks = async (req, res) => {
  const tasks = await Task.find({ user: req.user._id }).sort({ createdAt: -1 });
  res.json(tasks);
};

// POST /api/tasks - create
export const createTask = async (req, res) => {
  const { title, description, dueDate } = req.body;
  if (!title) return res.status(400).json({ message: "Title is required" });

  const task = await Task.create({ user: req.user._id, title, description, dueDate });
  res.status(201).json(task);
};

// PUT /api/tasks/:id - update
export const updateTask = async (req, res) => {
  const { id } = req.params;
  const task = await Task.findById(id);
  if (!task) return res.status(404).json({ message: "Task not found" });
  if (task.user.toString() !== req.user._id.toString()) return res.status(403).json({ message: "Not authorized" });

  const updated = await Task.findByIdAndUpdate(id, req.body, { new: true });
  res.json(updated);
};

// DELETE /api/tasks/:id
export const deleteTask = async (req, res) => {
  const { id } = req.params;
  const task = await Task.findById(id);
  if (!task) return res.status(404).json({ message: "Task not found" });
  if (task.user.toString() !== req.user._id.toString()) return res.status(403).json({ message: "Not authorized" });

  await task.remove();
  res.json({ message: "Task removed", id });
};
