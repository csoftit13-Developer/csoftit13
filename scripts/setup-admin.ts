import readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";
import { PrismaClient } from "@prisma/client";
import { hashPassword } from "../src/lib/auth";
import { setupAdminSchema } from "../src/lib/validation";

const prisma = new PrismaClient();

async function main() {
  const existing = await prisma.masterAdmin.findFirst();
  if (existing) {
    console.error(
      `Master Admin already exists (${existing.username} / ${existing.email}). Repeat setup is disabled. Use "npm run admin:reset" to securely reset the password.`
    );
    process.exit(1);
  }

  const rl = readline.createInterface({ input, output });
  try {
    console.log("=== CSoft IT Solutions — Secure Master Admin CLI Setup ===");
    const username = await rl.question("Master Admin Username: ");
    const email = await rl.question("Master Admin Email: ");
    const displayName =
      (await rl.question("Display Name [Balwant Kaur Sundarani]: ")) ||
      "Balwant Kaur Sundarani";
    const password = await rl.question(
      "Strong Password (min 12 chars, upper, lower, number, special): "
    );

    const parsed = setupAdminSchema.safeParse({
      username,
      email,
      displayName,
      password,
    });
    if (!parsed.success) {
      console.error("Validation error:", parsed.error.issues.map((i) => i.message).join("; "));
      process.exit(1);
    }

    const passwordHash = await hashPassword(parsed.data.password);
    const created = await prisma.masterAdmin.create({
      data: {
        username: parsed.data.username,
        email: parsed.data.email,
        displayName: parsed.data.displayName,
        passwordHash,
      },
    });
    console.log(`Master Admin created successfully: ${created.username} (${created.email})`);
  } finally {
    rl.close();
    await prisma.$disconnect();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
