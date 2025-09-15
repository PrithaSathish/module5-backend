// routes/userRoutes.js
import express from "express";
const router = express.Router();

// Example routes
router.post("/register", (req, res) => res.send("User register"));
router.post("/login", (req, res) => res.send("User login"));

export default router;
