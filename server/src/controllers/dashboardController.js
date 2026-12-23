
import { prisma } from "../config/db.js";

// GET ADMIN DASHBOARD STATISTICS
export const getDashboardStats = async (req, res) => {
    try {
        const [
            totalFoods,
            totalCategories,
            totalOrders,
            totalReservations,
            totalCustomers,
            recentOrders
        ] = await Promise.all([

            prisma.food.count(),

            prisma.category.count(),

            prisma.order.count(),

            prisma.reservation.count(),

            prisma.user.count({
                where: {
                    role: "CUSTOMER"
                }
            }),

            prisma.order.findMany({
                take: 5,
                orderBy: {
                    createdAt: "desc"
                },
                select: {
                    id: true,
                    customerName: true,
                    phone: true,
                    totalAmount: true,
                    status: true,
                    paymentMethod: true,
                    createdAt: true
                }
            })

        ]);

        return res.status(200).json({
            success: true,
            stats: {
                totalFoods,
                totalCategories,
                totalOrders,
                totalReservations,
                totalCustomers
            },
            recentOrders
        });

    } catch (error) {
        console.error("Dashboard statistics error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to load dashboard statistics."
        });
    }
};
