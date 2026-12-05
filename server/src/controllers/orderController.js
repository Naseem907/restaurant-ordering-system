
import { prisma } from "../config/db.js";

// 1. Create a new order
export const createOrder = async (req, res) => {
    try {
        const { customerName, phone, address, items, paymentMethod } = req.body;

        if (!customerName || !phone || !address || !Array.isArray(items) || items.length === 0) {
            return res.status(400).json({
                success: false,
                message: "Please provide customer details and at least one food item"
            });
        }

        if (paymentMethod && paymentMethod !== "CASH") {
            return res.status(400).json({
                success: false,
                message: "Only Cash on Delivery is currently supported"
            });
        }

        // Validate quantities and food IDs
        for (const item of items) {
            if (
                !item.foodId ||
                !Number.isInteger(item.quantity) ||
                item.quantity <= 0
            ) {
                return res.status(400).json({
                    success: false,
                    message: "Each item must have a valid foodId and positive quantity"
                });
            }
        }

        const foodIds = [...new Set(items.map(item => item.foodId))];

        const foods = await prisma.food.findMany({
            where: {
                id: { in: foodIds },
                available: true
            }
        });

        if (foods.length !== foodIds.length) {
            return res.status(400).json({
                success: false,
                message: "One or more food items do not exist or are unavailable"
            });
        }

        const foodMap = new Map(
            foods.map(food => [food.id, food])
        );

        // Calculate total using trusted database prices
        let totalAmount = 0;

        const orderItems = items.map(item => {
            const food = foodMap.get(item.foodId);
            const price = Number(food.price);

            totalAmount += price * item.quantity;

            return {
                foodId: food.id,
                quantity: item.quantity,
                price
            };
        });

        const order = await prisma.order.create({
            data: {
                customerName,
                phone,
                address,
                totalAmount,
                paymentMethod: "CASH",
                items: {
                    create: orderItems
                }
            },
            include: {
                items: {
                    include: {
                        food: true
                    }
                }
            }
        });

        return res.status(201).json({
            success: true,
            message: "Order placed successfully",
            order
        });

    } catch (error) {
        console.error("Create order error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to place order"
        });
    }
};


// 2. Get all orders (Admin only)
export const getOrders = async (req, res) => {
    try {
        const orders = await prisma.order.findMany({
            include: {
                items: {
                    include: {
                        food: true
                    }
                }
            },
            orderBy: {
                createdAt: "desc"
            }
        });

        return res.status(200).json({
            success: true,
            count: orders.length,
            orders
        });

    } catch (error) {
        console.error("Get orders error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch orders"
        });
    }
};


// 3. Get one order by ID (Admin only)
export const getOrderById = async (req, res) => {
    try {
        const { id } = req.params;

        const order = await prisma.order.findUnique({
            where: { id },
            include: {
                items: {
                    include: {
                        food: true
                    }
                }
            }
        });

        if (!order) {
            return res.status(404).json({
                success: false,
                message: "Order not found"
            });
        }

        return res.status(200).json({
            success: true,
            order
        });

    } catch (error) {
        console.error("Get order error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch order"
        });
    }
};


// 4. Update order status (Admin only)
export const updateOrderStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;

        const allowedStatuses = [
            "PENDING",
            "CONFIRMED",
            "PREPARING",
            "READY",
            "COMPLETED",
            "CANCELLED"
        ];

        if (!allowedStatuses.includes(status)) {
            return res.status(400).json({
                success: false,
                message: "Invalid order status"
            });
        }

        const order = await prisma.order.update({
            where: { id },
            data: { status }
        });

        return res.status(200).json({
            success: true,
            message: "Order status updated successfully",
            order
        });

    } catch (error) {
        console.error("Update order status error:", error);

        if (error.code === "P2025") {
            return res.status(404).json({
                success: false,
                message: "Order not found"
            });
        }

        return res.status(500).json({
            success: false,
            message: "Failed to update order status"
        });
    }
};
