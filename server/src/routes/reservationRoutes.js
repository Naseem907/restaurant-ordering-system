
import express from "express";

import {
    createReservation,
    getReservations,
    getReservationById,
    updateReservationStatus
} from "../controllers/reservationController.js";

import { protect, adminOnly } from "../middleware/authMiddleware.js";

const router = express.Router();

// Public route: Customer creates reservation
router.post("/", createReservation);

// Admin-only routes
router.get("/", protect, adminOnly, getReservations);
router.get("/:id", protect, adminOnly, getReservationById);
router.patch("/:id/status", protect, adminOnly, updateReservationStatus);

export default router;
