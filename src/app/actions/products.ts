"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/db";
import { getSession } from "@/lib/auth";
import type { ProductStatus } from "@prisma/client";

function parseFormProduct(formData: FormData) {
  const name = (formData.get("name") as string)?.trim();
  const description = (formData.get("description") as string)?.trim();
  const category = (formData.get("category") as string)?.trim();
  const minimumOrderQty = formData.get("minimumOrderQty")
    ? parseInt(formData.get("minimumOrderQty") as string)
    : null;
  const unit = (formData.get("unit") as string)?.trim() || null;
  const price = (formData.get("price") as string)?.trim() || null;
  const leadTime = (formData.get("leadTime") as string)?.trim() || null;
  const paymentTerms = (formData.get("paymentTerms") as string)?.trim() || null;
  const shippingTerms = (formData.get("shippingTerms") as string)?.trim() || null;
  const stockStatus = (formData.get("stockStatus") as string)?.trim() || null;
  const imageUrl = (formData.get("imageUrl") as string)?.trim() || null;
  const specifications = (formData.get("specifications") as string)?.trim() || null;
  const uses = (formData.get("uses") as string)?.trim() || null;
  const tags = (formData.get("tags") as string)?.trim() || null;
  const pricingType = (formData.get("pricingType") as string)?.trim() || null;
  const priceMin = (formData.get("priceMin") as string)?.trim() || null;
  const priceMax = (formData.get("priceMax") as string)?.trim() || null;
  const status = (formData.get("status") as ProductStatus) || "ACTIVE";
  return {
    name,
    description,
    category,
    minimumOrderQty: minimumOrderQty && minimumOrderQty > 0 ? minimumOrderQty : null,
    unit,
    price,
    leadTime,
    paymentTerms,
    shippingTerms,
    stockStatus,
    imageUrl,
    specifications,
    uses,
    tags,
    pricingType,
    priceMin,
    priceMax,
    status,
  };
}

export async function createProduct(formData: FormData) {
  const session = await getSession();
  if (!session || session.role !== "SUPPLIER") {
    return { error: "Only suppliers can create products." };
  }

  const profile = await prisma.supplierProfile.findUnique({
    where: { userId: session.id },
  });
  if (!profile) return { error: "Create your supplier profile first." };

  const data = parseFormProduct(formData);
  if (!data.name) return { error: "Product name is required." };

  await prisma.product.create({
    data: {
      supplierId: profile.id,
      ...data,
    },
  });
  revalidatePath("/dashboard");
  revalidatePath("/dashboard/products");
  revalidatePath("/products");
  revalidatePath("/suppliers");
  return {};
}

export async function updateProduct(productId: string, formData: FormData) {
  const session = await getSession();
  if (!session || session.role !== "SUPPLIER") return { error: "Unauthorized." };

  const product = await prisma.product.findFirst({
    where: { id: productId, supplier: { userId: session.id } },
  });
  if (!product) return { error: "Product not found." };

  const data = parseFormProduct(formData);
  if (!data.name) return { error: "Product name is required." };

  await prisma.product.update({
    where: { id: productId },
    data,
  });
  revalidatePath("/dashboard");
  revalidatePath("/dashboard/products");
  revalidatePath(`/dashboard/products/${productId}/edit`);
  revalidatePath("/products");
  revalidatePath(`/products/${productId}`);
  revalidatePath("/suppliers");
  return {};
}

export async function updateProductStatus(
  productId: string,
  status: ProductStatus
) {
  const session = await getSession();
  if (!session || session.role !== "SUPPLIER") return { error: "Unauthorized." };

  const product = await prisma.product.findFirst({
    where: { id: productId, supplier: { userId: session.id } },
  });
  if (!product) return { error: "Product not found." };

  await prisma.product.update({
    where: { id: productId },
    data: { status },
  });
  revalidatePath("/dashboard");
  revalidatePath("/dashboard/products");
  revalidatePath("/products");
  revalidatePath("/suppliers");
  return {};
}

export async function bulkUpdateProductStatus(
  productIds: string[],
  status: ProductStatus
) {
  const session = await getSession();
  if (!session || session.role !== "SUPPLIER") return { error: "Unauthorized." };
  if (!productIds.length) return {};

  const count = await prisma.product.updateMany({
    where: {
      id: { in: productIds },
      supplier: { userId: session.id },
    },
    data: { status },
  });
  revalidatePath("/dashboard");
  revalidatePath("/dashboard/products");
  revalidatePath("/products");
  revalidatePath("/suppliers");
  return { updated: count.count };
}

export async function deleteProduct(productId: string) {
  const session = await getSession();
  if (!session || session.role !== "SUPPLIER") return { error: "Unauthorized." };

  const product = await prisma.product.findFirst({
    where: { id: productId, supplier: { userId: session.id } },
  });
  if (!product) return { error: "Product not found." };

  await prisma.product.delete({ where: { id: productId } });
  revalidatePath("/dashboard");
  revalidatePath("/dashboard/products");
  revalidatePath("/products");
  revalidatePath("/suppliers");
  return {};
}
