import { PrismaPg } from "@prisma/adapter-pg";
import { getEnvVariable } from "#/lib/utils.ts";
import { PrismaClient } from "./generated/prisma/client.js";

const DATABASE_URL = getEnvVariable("DATABASE_URL");

const adapter = new PrismaPg({
	connectionString: DATABASE_URL,
});

declare global {
	var __prisma: PrismaClient | undefined;
}

export const prisma = globalThis.__prisma || new PrismaClient({ adapter });

if (process.env.NODE_ENV !== "production") {
	globalThis.__prisma = prisma;
}
