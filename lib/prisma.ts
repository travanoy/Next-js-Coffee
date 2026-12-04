import { PrismaClient } from "@/app/generated/prisma/client";

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
  prismaClient: typeof PrismaClient | undefined;
};

if (globalForPrisma.prismaClient !== PrismaClient) {
  globalForPrisma.prisma = undefined;
  globalForPrisma.prismaClient = PrismaClient;
}

export const prisma = globalForPrisma.prisma ?? new PrismaClient();

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;
