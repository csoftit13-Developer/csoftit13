import readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";
import { PrismaClient } from "@prisma/client";
import { hashPassword } from "../src/lib/auth";
import { setupAdminSchema } from "../src/lib/validation";

const prisma = new PrismaClient();

async function main() {
  const admin = await prisma.masterAdmin.findFirst();
  if (!admin) {
    console.error("No Master Admin account exists yet. Use /admin/setup or npm run admin:setup.");
    process.exit(1);
  }

  const rl = readline.createInterface({ input, output });
  try {
    console.log(`=== Reset Master Admin Password (${admin.username} / ${admin.email}) ===`);
    const password = await rl.question(
      "New Strong Password (min 12 chars, upper, lower, number, special): "
    );
    const parsed = setupAdminSchema.shape.password.safeParse(password);
    if (!parsed.success) {
      console.error("Password validation failed:", parsed.error.issues.map((i) => i.message).join("; "));
      process.exit(1);
    }

    const passwordHash = await hashPassword(parsed.data);
    await prisma.masterAdmin.update({
      where: { id: admin.id },
      data: {
        passwordHash,
        failedLoginCount: 0,
        lockedUntil: null,
        sessionVersion: { increment: 1 },
      },
    });

    await prisma.adminActivityLog.create({
      data: {
        adminId: admin.id,
        action: "PASSWORD_RESET_CLI",
        entityType: "MasterAdmin",
        entityId: admin.id,
        details: "Master Admin password reset via secure CLI; existing sessions invalidated.",
        ipAddress: "cli",
      },
    });

    console.log("Master Admin password updated and all previous sessions invalidated.");
  } finally {
    rl.close();
    await prisma.$disconnect();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
