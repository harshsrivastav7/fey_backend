import express from "express";
import { register, login } from "../controllers/authController.js";

const router = express.Router();

router.post("/register", register);   // ✅ slash IMPORTANT
router.post("/login", login);

console.log("Auth routes working");

export default router;