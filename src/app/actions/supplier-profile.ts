"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/db";
import { getSession } from "@/lib/auth";

export async function saveSupplierProfile(formData: FormData) {
  const session = await getSession();
  if (!session || session.role !== "SUPPLIER") {
    return { error: "Only suppliers can create a profile." };
  }

  const companyName = (formData.get("companyName") as string)?.trim();
  const description = (formData.get("description") as string)?.trim();
  const location = (formData.get("location") as string)?.trim();

  if (!companyName) return { error: "Company name is required." };

  await prisma.supplierProfile.upsert({
    where: { userId: session.id },
    create: {
      userId: session.id,
      companyName,
      description: description || null,
      location: location || null,
    },
    update: {
      companyName,
      description: description || null,
      location: location || null,
    },
  });
  revalidatePath("/dashboard");
  revalidatePath("/dashboard/supplier-profile");
  revalidatePath("/suppliers");
  return {};
}
