
import express from "express";

import {
    createOrder,
    getOrders,
    getOrderById,
    updateOrderStatus
} from "../controllers/orderController.js";

import { protect, adminOnly } from "../middleware/authMiddleware.js";

const router = express.Router();

// Public route: Customers can place orders
router.post("/", createOrder);

// Admin-only routes
router.get("/", protect, adminOnly, getOrders);
router.get("/:id", protect, adminOnly, getOrderById);
router.patch("/:id/status", protect, adminOnly, updateOrderStatus);

export default router;
