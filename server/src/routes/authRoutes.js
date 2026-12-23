
import express from "express";

import {
    registerUser,
    loginUser,
    getCustomers
} from "../controllers/authController.js";

import {
    protect,
    adminOnly
} from "../middleware/authMiddleware.js";

const router = express.Router();

// Public routes
router.post("/register", registerUser);
router.post("/login", loginUser);

// Protected endpoint
router.get("/me", protect, (req, res) => {
    res.json({
        success: true,
        message: "You are authenticated!",
        user: req.user
    });
});

// Admin-only: Get all customers
router.get("/customers", protect, adminOnly, getCustomers);

export default router;
