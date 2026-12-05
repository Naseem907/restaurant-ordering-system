import { prisma } from "./config/db.js";
         
async function testConnection() {
    try {                                       
        const result = await prisma.$queryRaw`SELECT NOW()`;

        console.log("PostgreSQL Connected Successfully!");
        console.log(result);

    } catch (error) {
        console.error("Connection Failed:", error.message);

    } finally {
        await prisma.$disconnect();
    }
}

testConnection();