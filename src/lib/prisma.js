import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis;

/**
 * Singleton PrismaClient instance.
 * Prevents creating multiple database connection pools during Next.js hot-reloading.
 */
export const prisma =
  globalForPrisma.prisma ||
  new PrismaClient({
    log: process.env.NODE_ENV === "development" ? ["error", "warn"] : ["error"],
  });

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}

const TRANSIENT_MESSAGES = [
  "Server has closed the connection",
  "Can't reach database server",
  "Connection terminated unexpectedly",
  "Unable to start a transaction",
  "ECONNRESET",
];

/**
 * Retries a Prisma operation once if Supabase's transaction pooler closed an idle connection.
 */
export async function withDbRetry(operation) {
  try {
    return await operation();
  } catch (error) {
    const msg = error?.message || "";
    const isTransient =
      error?.code === "P1017" ||
      error?.code === "P1001" ||
      TRANSIENT_MESSAGES.some((m) => msg.includes(m));

    if (!isTransient) {
      throw error;
    }

    await new Promise((resolve) => setTimeout(resolve, 150));
    return await operation();
  }
}
