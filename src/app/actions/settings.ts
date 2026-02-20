"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/db";
import { getSession } from "@/lib/auth";
import {
  hashPassword,
  verifyPassword,
  validatePassword,
} from "@/lib/auth";

export async function changePassword(formData: FormData) {
  const session = await getSession();
  if (!session) return { error: "You must be logged in." };

  const currentPassword = formData.get("currentPassword") as string;
  const newPassword = formData.get("newPassword") as string;

  if (!currentPassword || !newPassword) {
    return { error: "All fields are required." };
  }

  const pwError = validatePassword(newPassword);
  if (pwError) return { error: pwError };

  const user = await prisma.user.findUnique({
    where: { id: session.id },
    select: { passwordHash: true },
  });
  if (!user) return { error: "User not found." };

  const valid = await verifyPassword(currentPassword, user.passwordHash);
  if (!valid) return { error: "Current password is incorrect." };

  const passwordHash = await hashPassword(newPassword);
  await prisma.user.update({
    where: { id: session.id },
    data: { passwordHash },
  });

  revalidatePath("/dashboard/settings");
  return { success: true };
}
