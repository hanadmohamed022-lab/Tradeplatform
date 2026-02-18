"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/db";
import { getSession } from "@/lib/auth";

export async function createProduct(formData: FormData) {
  const session = await getSession();
  if (!session || session.role !== "SUPPLIER") {
    return { error: "Only suppliers can create products." };
  }

  const profile = await prisma.supplierProfile.findUnique({
    where: { userId: session.id },
  });
  if (!profile) return { error: "Create your supplier profile first." };

  const name = (formData.get("name") as string)?.trim();
  const description = (formData.get("description") as string)?.trim();
  const category = (formData.get("category") as string)?.trim();
  if (!name) return { error: "Product name is required." };

  await prisma.product.create({
    data: {
      supplierId: profile.id,
      name,
      description: description || null,
      category: category || null,
    },
  });
  revalidatePath("/dashboard/products");
  revalidatePath("/products");
  revalidatePath("/suppliers");
  return {};
}

export async function deleteProduct(productId: string) {
  const session = await getSession();
  if (!session || session.role !== "SUPPLIER") return { error: "Unauthorized." };

  const product = await prisma.product.findFirst({
    where: { id: productId, supplier: { userId: session.id } },
  });
  if (!product) return { error: "Product not found." };

  await prisma.product.delete({ where: { id: productId } });
  revalidatePath("/dashboard/products");
  revalidatePath("/products");
  revalidatePath("/suppliers");
  return {};
}
