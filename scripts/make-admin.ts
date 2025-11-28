import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function makeAdmin(email: string) {
  try {
    const user = await prisma.user.findUnique({
      where: { email },
    });

    if (!user) {
      console.log(`❌ User with email "${email}" not found.`);
      return;
    }

    if (user.role === "ADMIN") {
      console.log(`✅ User "${email}" is already an admin.`);
      return;
    }

    await prisma.user.update({
      where: { email },
      data: { role: "ADMIN" },
    });

    console.log(`✅ Successfully promoted "${email}" to ADMIN role!`);
  } catch (error) {
    console.error("Error:", error);
  } finally {
    await prisma.$disconnect();
  }
}

// Get email from command line argument
const email = process.argv[2];

if (!email) {
  console.log("Usage: npm run make-admin <email>");
  console.log("Example: npm run make-admin user@example.com");
  process.exit(1);
}

makeAdmin(email);

