import "dotenv/config";
import { prisma } from "./src/config/db.js";

try {
    const user = await prisma.user.update({
        where: {
            email: "customer@example.com"
        },
        data: {
            role: "ADMIN"
        },
        select: {
            id: true,
            name: true,
            email: true,
            role: true
        }
    });

    console.log("Admin account created successfully:");
    console.log(user);

} catch (error) {
    console.error("Admin promotion failed:", error.message);
} finally {
    await prisma.$disconnect();
}