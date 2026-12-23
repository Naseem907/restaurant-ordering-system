
import express from "express";

import { getDashboardStats } from "../controllers/dashboardController.js";

import {
    protect,
    adminOnly
} from "../middleware/authMiddleware.js";

const router = express.Router();

// Admin-only dashboard statistics
router.get("/stats", protect, adminOnly, getDashboardStats);

export default router;
