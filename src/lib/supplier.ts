import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/db";

export async function requireSupplier() {
  const session = await getSession();
  if (!session || session.role !== "SUPPLIER") redirect("/dashboard");
  const profile = await prisma.supplierProfile.findUnique({
    where: { userId: session.id },
  });
  return { session, profile };
}
