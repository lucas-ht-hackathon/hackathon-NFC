import bcrypt from "bcryptjs";
import { prisma } from "./prisma";

async function seed() {
  const hashedPassword1 = await bcrypt.hash("demo123", 10);
  const hashedPassword2 = await bcrypt.hash("demo456", 10);

  await prisma.user.upsert({
    where: { email: "demo1@example.com" },
    update: {},
    create: {
      email: "demo1@example.com",
      name: "Demo One",
      password: hashedPassword1,
    },
  });

  await prisma.user.upsert({
    where: { email: "demo2@example.com" },
    update: {},
    create: {
      email: "demo2@example.com",
      name: "Demo Two",
      password: hashedPassword2,
    },
  });

  console.log("Database seeded successfully with 2 users");
}

seed()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
