import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

// Construct DATABASE_URL from environment variables
const getDatabaseUrl = () => {
  const user = process.env.POSTGRES_USER || "admin";
  const password = process.env.POSTGRES_PASSWORD || "password123";
  const host = process.env.POSTGRES_HOST || "postgres";
  const port = process.env.POSTGRES_PORT || "5432";
  const db = process.env.POSTGRES_DB || "hackathon";

  return `postgresql://${user}:${password}@${host}:${port}/${db}?schema=public`;
};

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    datasources: {
      db: {
        url: getDatabaseUrl(),
      },
    },
  });

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;
