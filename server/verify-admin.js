import "dotenv/config";
import { prisma } from "./src/config/db.js";

try {
    const user = await prisma.user.findUnique({
        where: {
            email: "customer@example.com"
        },
        select: {
            name: true,
            email: true,
            role: true
        }
    });

    console.log("Account details:", user);

} catch (error) {
    console.error("Verification failed:", error.message);
} finally {
    await prisma.$disconnect();
}