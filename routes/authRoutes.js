import express from "express";
import rateLimit from "express-rate-limit";
import { signup, login } from "../controllers/authController.js";

const router = express.Router();

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5, // only 5 login attempts
  message: "Too many login attempts, please try again later."
});

router.post("/signup", signup);
router.post("/login", loginLimiter,login);

export default router;