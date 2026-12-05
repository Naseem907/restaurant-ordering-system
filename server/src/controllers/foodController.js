
import { prisma } from "../config/db.js";

// CREATE FOOD - Admin only
export const createFood = async (req, res) => {
    try {
        const { name, description, price, image, categoryId } = req.body;

        if (
            typeof name !== "string" || !name.trim() ||
            typeof description !== "string" || !description.trim() ||
            price === undefined ||
            !Number.isFinite(Number(price)) ||
            Number(price) <= 0 ||
            typeof categoryId !== "string" || !categoryId.trim()
        ) {
            return res.status(400).json({
                success: false,
                message: "Valid name, description, price and categoryId are required"
            });
        }

        const category = await prisma.category.findUnique({
            where: { id: categoryId }
        });

        if (!category) {
            return res.status(404).json({
                success: false,
                message: "Category not found"
            });
        }

        const food = await prisma.food.create({
            data: {
                name: name.trim(),
                description: description.trim(),
                price: Number(price),
                image: image || null,
                categoryId
            },
            include: { category: true }
        });

        res.status(201).json({
            success: true,
            message: "Food created successfully",
            food
        });

    } catch (error) {
        console.error("Create food error:", error);
        res.status(500).json({
            success: false,
            message: "Failed to create food"
        });
    }
};

// GET ALL FOOD - Public
export const getFoods = async (req, res) => {
    try {
        const foods = await prisma.food.findMany({
            include: { category: true },
            orderBy: { createdAt: "desc" }
        });

        res.status(200).json({
            success: true,
            count: foods.length,
            foods
        });

    } catch (error) {
        console.error("Get foods error:", error);
        res.status(500).json({
            success: false,
            message: "Failed to fetch foods"
        });
    }
};

// GET SINGLE FOOD - Public
export const getFoodById = async (req, res) => {
    try {
        const { id } = req.params;

        const food = await prisma.food.findUnique({
            where: { id },
            include: { category: true }
        });

        if (!food) {
            return res.status(404).json({
                success: false,
                message: "Food not found"
            });
        }

        res.status(200).json({ success: true, food });

    } catch (error) {
        console.error("Get food error:", error);
        res.status(500).json({
            success: false,
            message: "Failed to fetch food"
        });
    }
};

// UPDATE FOOD - Admin only
export const updateFood = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, description, price, image, categoryId, available } = req.body;

        const data = {};

        if (name !== undefined) {
            if (typeof name !== "string" || !name.trim()) {
                return res.status(400).json({ success: false, message: "Invalid food name" });
            }
            data.name = name.trim();
        }

        if (description !== undefined) {
            if (typeof description !== "string" || !description.trim()) {
                return res.status(400).json({ success: false, message: "Invalid description" });
            }
            data.description = description.trim();
        }

        if (price !== undefined) {
            if (!Number.isFinite(Number(price)) || Number(price) <= 0) {
                return res.status(400).json({ success: false, message: "Price must be positive" });
            }
            data.price = Number(price);
        }

        if (image !== undefined) data.image = image || null;

        if (categoryId !== undefined) {
            const category = await prisma.category.findUnique({
                where: { id: categoryId }
            });

            if (!category) {
                return res.status(404).json({ success: false, message: "Category not found" });
            }
            data.categoryId = categoryId;
        }

        if (available !== undefined) {
            if (typeof available !== "boolean") {
                return res.status(400).json({ success: false, message: "Available must be true or false" });
            }
            data.available = available;
        }

        if (Object.keys(data).length === 0) {
            return res.status(400).json({
                success: false,
                message: "Provide at least one field to update"
            });
        }

        const food = await prisma.food.update({
            where: { id },
            data,
            include: { category: true }
        });

        res.status(200).json({
            success: true,
            message: "Food updated successfully",
            food
        });

    } catch (error) {
        if (error.code === "P2025") {
            return res.status(404).json({ success: false, message: "Food not found" });
        }

        console.error("Update food error:", error);
        res.status(500).json({ success: false, message: "Failed to update food" });
    }
};

// DELETE FOOD - Admin only
export const deleteFood = async (req, res) => {
    try {
        const { id } = req.params;

        await prisma.food.delete({ where: { id } });

        res.status(200).json({
            success: true,
            message: "Food deleted successfully"
        });

    } catch (error) {
        if (error.code === "P2025") {
            return res.status(404).json({ success: false, message: "Food not found" });
        }

        if (error.code === "P2003") {
            return res.status(409).json({
                success: false,
                message: "Cannot delete food because it is linked to existing orders"
            });
        }

        console.error("Delete food error:", error);
        res.status(500).json({ success: false, message: "Failed to delete food" });
    }
};
