import { prisma } from "./src/config/db.js";

console.log("User model:", typeof prisma.user);

try {
    await prisma.$queryRaw`SELECT 1`;
    console.log("Database connection: SUCCESS");
} catch (error) {
    console.error("Database error:", error.message);
} finally {
    await prisma.$disconnect();
}