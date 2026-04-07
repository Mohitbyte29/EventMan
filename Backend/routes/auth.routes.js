import express from "express"
import { Router } from "express"
import { loginUser, registerUser, verifyOtp } from "../controllers/auth.controller.js";
import { registerSchema } from "../middlewares/auth.validation.js";

const router = Router()

router.post('/register', registerUser);
router.post('/login', loginUser);
router.post('/verify-otp', verifyOtp);

export const authRouter = router;


