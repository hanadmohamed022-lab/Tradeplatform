"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/db";
import { getSession } from "@/lib/auth";

export async function submitVerification(formData: FormData) {
  const session = await getSession();
  if (!session || session.role !== "SUPPLIER") return { error: "Unauthorized." };

  const profile = await prisma.supplierProfile.findUnique({
    where: { userId: session.id },
  });
  if (!profile) return { error: "Create your profile first." };

  const registrationNumber = (formData.get("registrationNumber") as string)?.trim();
  const documentUrls = (formData.get("documentUrls") as string)?.trim();

  await prisma.supplierVerificationSubmission.upsert({
    where: { supplierProfileId: profile.id },
    create: {
      supplierProfileId: profile.id,
      registrationNumber: registrationNumber || null,
      documentUrls: documentUrls || null,
      status: "PENDING",
    },
    update: {
      registrationNumber: registrationNumber || null,
      documentUrls: documentUrls || null,
      status: "PENDING",
      submittedAt: new Date(),
    },
  });
  revalidatePath("/dashboard/verification");
  revalidatePath("/dashboard");
  return {};
}
