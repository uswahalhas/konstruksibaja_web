import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();
const email = process.argv[2];
const password = process.argv[3];
const nama = process.argv[4] || "Administrator";

async function main() {
  if (!email || !password) throw new Error("Pemakaian: npx tsx scripts/buat-admin.ts email password [nama]");
  const passwordHash = await bcrypt.hash(password, 10);
  await prisma.user.upsert({
    where: { email: email.toLowerCase() },
    update: { passwordHash, role: "ADMINISTRATOR", isActive: true, name: nama },
    create: { email: email.toLowerCase(), passwordHash, role: "ADMINISTRATOR", name: nama },
  });
  console.log("Administrator siap:", email);
}
main().finally(() => prisma.$disconnect());