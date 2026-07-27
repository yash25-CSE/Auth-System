import express from "express";
import { registerUser, loginUser, verifyOtp, forgotPassword, resetPassword } from "../controllers/authController.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/register", registerUser);


router.post("/login", loginUser);

router.get("/profile", authMiddleware, (req, res) => {

    res.json({
        success: true,
        message: "Welcome",
        user: req.user
    });

});


router.post("/verify-otp", verifyOtp);


router.post("/forgot-password", forgotPassword);

router.post("/reset-password", resetPassword);

export default router;