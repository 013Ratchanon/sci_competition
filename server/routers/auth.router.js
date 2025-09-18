const router = express.Router();
import express from "express";
import authController from "../controllers/auth.controller.js";
//POST http://localhost:500/api/v1/auth/signup
router.post("/signup", authController.signUp);

//GET http://localhost:5000/api/v1/auth/verify
router.get("/verify/:token", authController.verifyEmail);

//GET http://localhost:500/api/v1/auth/signup
// router.post("/signin", authController.signIn);

export default router;
