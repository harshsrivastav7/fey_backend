import express from "express";
import { protect, isAdmin } from "../middleware/authMiddleware.js";

const router = express.Router();
console.log("Test Route Loaded ✅");
router.get("/admin", protect, isAdmin, (req, res) => {
  res.json({ message: "Welcome Admin 🔥" });
});

export default router;