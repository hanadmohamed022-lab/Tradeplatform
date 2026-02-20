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
  const industriesServed = (formData.get("industriesServed") as string)?.trim();
  const defaultMoq = (formData.get("defaultMoq") as string)?.trim();
  const defaultLeadTime = (formData.get("defaultLeadTime") as string)?.trim();
  const certifications = (formData.get("certifications") as string)?.trim();
  const website = (formData.get("website") as string)?.trim();
  const contactPhone = (formData.get("contactPhone") as string)?.trim();

  if (!companyName) return { error: "Company name is required." };

  await prisma.supplierProfile.upsert({
    where: { userId: session.id },
    create: {
      userId: session.id,
      companyName,
      description: description || null,
      location: location || null,
      industriesServed: industriesServed || null,
      defaultMoq: defaultMoq || null,
      defaultLeadTime: defaultLeadTime || null,
      certifications: certifications || null,
      website: website || null,
      contactPhone: contactPhone || null,
    },
    update: {
      companyName,
      description: description || null,
      location: location || null,
      industriesServed: industriesServed || null,
      defaultMoq: defaultMoq || null,
      defaultLeadTime: defaultLeadTime || null,
      certifications: certifications || null,
      website: website || null,
      contactPhone: contactPhone || null,
    },
  });
  revalidatePath("/dashboard");
  revalidatePath("/dashboard/supplier-profile");
  revalidatePath("/dashboard/profile");
  revalidatePath("/suppliers");
  return {};
}
