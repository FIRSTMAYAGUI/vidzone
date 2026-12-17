import { prisma } from "./config/db.js";

const [row] = await prisma.$queryRaw<{ version: string }[]>`SELECT version()`;
console.log("Connected:", row.version);
await prisma.$disconnect();