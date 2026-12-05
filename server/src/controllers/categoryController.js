
import { prisma } from "../config/db.js";

// CREATE CATEGORY - Admin only
export const createCategory = async (req, res) => {
    try {
        const { name } = req.body;

        if (!name || !name.trim()) {
            return res.status(400).json({
                success: false,
                message: "Category name is required"
            });
        }

        const category = await prisma.category.create({
            data: {
                name: name.trim()
            }
        });

        res.status(201).json({
            success: true,
            message: "Category created successfully",
            category
        });

    } catch (error) {
        if (error.code === "P2002") {
            return res.status(409).json({
                success: false,
                message: "Category already exists"
            });
        }

        console.error("Create category error:", error);
        res.status(500).json({
            success: false,
            message: "Failed to create category"
        });
    }
};

// GET ALL CATEGORIES - Public
export const getCategories = async (req, res) => {
    try {
        const categories = await prisma.category.findMany({
            orderBy: {
                name: "asc"
            }
        });

        res.status(200).json({
            success: true,
            count: categories.length,
            categories
        });

    } catch (error) {
        console.error("Get categories error:", error);
        res.status(500).json({
            success: false,
            message: "Failed to fetch categories"
        });
    }
};

// GET SINGLE CATEGORY - Public
export const getCategoryById = async (req, res) => {
    try {
        const { id } = req.params;

        const category = await prisma.category.findUnique({
            where: { id },
            include: {
                foods: true
            }
        });

        if (!category) {
            return res.status(404).json({
                success: false,
                message: "Category not found"
            });
        }

        res.status(200).json({
            success: true,
            category
        });

    } catch (error) {
        console.error("Get category error:", error);
        res.status(500).json({
            success: false,
            message: "Failed to fetch category"
        });
    }
};

// UPDATE CATEGORY - Admin only
export const updateCategory = async (req, res) => {
    try {
        const { id } = req.params;
        const { name } = req.body;

        if (!name || !name.trim()) {
            return res.status(400).json({
                success: false,
                message: "Category name is required"
            });
        }

        const category = await prisma.category.update({
            where: { id },
            data: {
                name: name.trim()
            }
        });

        res.status(200).json({
            success: true,
            message: "Category updated successfully",
            category
        });

    } catch (error) {
        if (error.code === "P2025") {
            return res.status(404).json({
                success: false,
                message: "Category not found"
            });
        }

        if (error.code === "P2002") {
            return res.status(409).json({
                success: false,
                message: "Category name already exists"
            });
        }

        console.error("Update category error:", error);
        res.status(500).json({
            success: false,
            message: "Failed to update category"
        });
    }
};

// DELETE CATEGORY - Admin only
export const deleteCategory = async (req, res) => {
    try {
        const { id } = req.params;

        await prisma.category.delete({
            where: { id }
        });

        res.status(200).json({
            success: true,
            message: "Category deleted successfully"
        });

    } catch (error) {
        if (error.code === "P2025") {
            return res.status(404).json({
                success: false,
                message: "Category not found"
            });
        }

        if (error.code === "P2003") {
            return res.status(409).json({
                success: false,
                message: "Cannot delete category because it has food items"
            });
        }

        console.error("Delete category error:", error);
        res.status(500).json({
            success: false,
            message: "Failed to delete category"
        });
    }
};
