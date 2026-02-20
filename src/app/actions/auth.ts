"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import crypto from "crypto";
import { prisma } from "@/lib/db";
import {
  createSession,
  destroySession,
  hashPassword,
  verifyPassword,
  getSession,
  validatePassword,
} from "@/lib/auth";
import type { Role } from "@prisma/client";

export async function register(formData: FormData) {
  const email = (formData.get("email") as string)?.trim().toLowerCase();
  const password = formData.get("password") as string;
  const name = (formData.get("name") as string)?.trim();
  const role = (formData.get("role") as Role) || "BUYER";

  if (!email || !password) {
    return { error: "Email and password are required." };
  }
  const pwError = validatePassword(password);
  if (pwError) return { error: pwError };
  if (!["BUYER", "SUPPLIER"].includes(role)) {
    return { error: "Invalid role." };
  }

  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) return { error: "An account with this email already exists." };

  const passwordHash = await hashPassword(password);
  const user = await prisma.user.create({
    data: { email, passwordHash, name: name || null, role },
  });

  await createSession({
    id: user.id,
    email: user.email,
    role: user.role,
    name: user.name,
  });
  revalidatePath("/", "layout");
  redirect("/dashboard");
}

export async function login(formData: FormData) {
  const email = (formData.get("email") as string)?.trim().toLowerCase();
  const password = formData.get("password") as string;

  if (!email || !password) {
    return { error: "Email and password are required." };
  }

  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) return { error: "Invalid email or password." };

  const ok = await verifyPassword(password, user.passwordHash);
  if (!ok) return { error: "Invalid email or password." };

  await createSession({
    id: user.id,
    email: user.email,
    role: user.role,
    name: user.name,
  });
  revalidatePath("/", "layout");
  redirect("/dashboard");
}

export async function logout() {
  await destroySession();
  revalidatePath("/", "layout");
  redirect("/");
}

export async function getCurrentUser() {
  return getSession();
}

export async function requestPasswordReset(formData: FormData) {
  const email = (formData.get("email") as string)?.trim().toLowerCase();
  if (!email) return { error: "Email is required." };

  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) {
    return { success: true };
  }

  const token = crypto.randomBytes(32).toString("hex");
  const expiresAt = new Date(Date.now() + 60 * 60 * 1000);

  await prisma.passwordResetToken.deleteMany({ where: { userId: user.id } });
  await prisma.passwordResetToken.create({
    data: { userId: user.id, token, expiresAt },
  });

  const baseUrl = process.env.NEXTAUTH_URL || "http://localhost:3000";
  const resetUrl = `${baseUrl}/reset-password?token=${token}`;

  if (process.env.RESEND_API_KEY) {
    const { Resend } = await import("resend");
    const resend = new Resend(process.env.RESEND_API_KEY);
    await resend.emails.send({
      from: process.env.RESEND_FROM || "SuuqExchange <noreply@resend.dev>",
      to: user.email,
      subject: "Reset your SuuqExchange password",
      html: `<p>Click <a href="${resetUrl}">here</a> to reset your password. Link expires in 1 hour.</p>`,
    });
  } else if (process.env.NODE_ENV === "development") {
    console.log("[DEV] Password reset link:", resetUrl);
  }

  return { success: true };
}

export async function resetPassword(formData: FormData) {
  const token = (formData.get("token") as string)?.trim();
  const password = formData.get("password") as string;

  if (!token || !password) {
    return { error: "Invalid or expired link. Request a new one." };
  }
  const pwError = validatePassword(password);
  if (pwError) return { error: pwError };

  const record = await prisma.passwordResetToken.findUnique({
    where: { token, usedAt: null },
    include: { user: true },
  });
  if (!record || record.expiresAt < new Date()) {
    return { error: "Invalid or expired link. Request a new one." };
  }

  const passwordHash = await hashPassword(password);
  await prisma.$transaction([
    prisma.user.update({
      where: { id: record.userId },
      data: { passwordHash },
    }),
    prisma.passwordResetToken.update({
      where: { id: record.id },
      data: { usedAt: new Date() },
    }),
  ]);

  await createSession({
    id: record.user.id,
    email: record.user.email,
    role: record.user.role,
    name: record.user.name,
  });
  revalidatePath("/", "layout");
  redirect("/dashboard");
}
