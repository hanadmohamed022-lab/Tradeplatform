"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/db";
import { getSession } from "@/lib/auth";

export async function approveSupplier(supplierProfileId: string) {
  const session = await getSession();
  if (!session || session.role !== "ADMIN") {
    return { error: "Only admins can approve suppliers." };
  }

  await prisma.supplierProfile.update({
    where: { id: supplierProfileId },
    data: { verified: true },
  });
  revalidatePath("/dashboard/admin");
  revalidatePath("/suppliers");
  return {};
}

export async function unverifySupplier(supplierProfileId: string) {
  const session = await getSession();
  if (!session || session.role !== "ADMIN") {
    return { error: "Only admins can unverify suppliers." };
  }

  await prisma.supplierProfile.update({
    where: { id: supplierProfileId },
    data: { verified: false },
  });
  revalidatePath("/dashboard/admin");
  revalidatePath("/suppliers");
  return {};
}
