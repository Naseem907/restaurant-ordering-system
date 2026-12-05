
import { prisma } from "../config/db.js";

// 1. Create a reservation (Public)
export const createReservation = async (req, res) => {
    try {
        const { customerName, phone, date } = req.body;

        if (!customerName || !phone || !date) {
            return res.status(400).json({
                success: false,
                message: "Please provide customer name, phone, and reservation date"
            });
        }

        const reservationDate = new Date(date);

        if (Number.isNaN(reservationDate.getTime())) {
            return res.status(400).json({
                success: false,
                message: "Invalid reservation date"
            });
        }

        if (reservationDate <= new Date()) {
            return res.status(400).json({
                success: false,
                message: "Reservation date must be in the future"
            });
        }

        const reservation = await prisma.reservation.create({
            data: {
                customerName: customerName.trim(),
                phone: phone.trim(),
                date: reservationDate
            }
        });

        return res.status(201).json({
            success: true,
            message: "Reservation created successfully",
            reservation
        });

    } catch (error) {
        console.error("Create reservation error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to create reservation"
        });
    }
};


// 2. Get all reservations (Admin only)
export const getReservations = async (req, res) => {
    try {
        const reservations = await prisma.reservation.findMany({
            orderBy: {
                date: "asc"
            }
        });

        return res.status(200).json({
            success: true,
            count: reservations.length,
            reservations
        });

    } catch (error) {
        console.error("Get reservations error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch reservations"
        });
    }
};


// 3. Get one reservation by ID (Admin only)
export const getReservationById = async (req, res) => {
    try {
        const { id } = req.params;

        const reservation = await prisma.reservation.findUnique({
            where: { id }
        });

        if (!reservation) {
            return res.status(404).json({
                success: false,
                message: "Reservation not found"
            });
        }

        return res.status(200).json({
            success: true,
            reservation
        });

    } catch (error) {
        console.error("Get reservation error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch reservation"
        });
    }
};


// 4. Update reservation status (Admin only)
export const updateReservationStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;

        const allowedStatuses = [
            "PENDING",
            "CONFIRMED",
            "CANCELLED"
        ];

        if (!allowedStatuses.includes(status)) {
            return res.status(400).json({
                success: false,
                message: "Invalid reservation status"
            });
        }

        const reservation = await prisma.reservation.update({
            where: { id },
            data: { status }
        });

        return res.status(200).json({
            success: true,
            message: "Reservation status updated successfully",
            reservation
        });

    } catch (error) {
        console.error("Update reservation status error:", error);

        if (error.code === "P2025") {
            return res.status(404).json({
                success: false,
                message: "Reservation not found"
            });
        }

        return res.status(500).json({
            success: false,
            message: "Failed to update reservation status"
        });
    }
};
