"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/db";
import { getSession } from "@/lib/auth";
import type { InquiryStatus } from "@prisma/client";

export async function createInquiry(data: {
  supplierId: string;
  productId?: string;
  subject: string;
  message: string;
  quantity?: string;
  targetPrice?: string;
}) {
  const session = await getSession();
  if (!session || session.role !== "BUYER") return { error: "Only buyers can create inquiries." };

  const supplier = await prisma.supplierProfile.findUnique({
    where: { id: data.supplierId },
  });
  if (!supplier) return { error: "Supplier not found." };

  if (data.productId) {
    const product = await prisma.product.findFirst({
      where: { id: data.productId, supplierId: data.supplierId },
    });
    if (!product) return { error: "Product not found." };
  }

  await prisma.inquiry.create({
    data: {
      buyerId: session.id,
      supplierId: data.supplierId,
      productId: data.productId || null,
      subject: data.subject,
      message: data.message,
      quantity: data.quantity || null,
      targetPrice: data.targetPrice || null,
    },
  });
  revalidatePath("/dashboard/inquiries");
  revalidatePath("/dashboard");
  return {};
}

export async function updateInquiryStatus(inquiryId: string, status: InquiryStatus) {
  const session = await getSession();
  if (!session || session.role !== "SUPPLIER") return { error: "Unauthorized." };

  const inquiry = await prisma.inquiry.findFirst({
    where: { id: inquiryId, supplier: { userId: session.id } },
  });
  if (!inquiry) return { error: "Inquiry not found." };

  await prisma.inquiry.update({
    where: { id: inquiryId },
    data: { status },
  });
  revalidatePath("/dashboard");
  revalidatePath("/dashboard/inquiries");
  revalidatePath(`/dashboard/inquiries/${inquiryId}`);
  return {};
}

export async function updateInquiryNotes(inquiryId: string, internalNotes: string | null) {
  const session = await getSession();
  if (!session || session.role !== "SUPPLIER") return { error: "Unauthorized." };

  const inquiry = await prisma.inquiry.findFirst({
    where: { id: inquiryId, supplier: { userId: session.id } },
  });
  if (!inquiry) return { error: "Inquiry not found." };

  await prisma.inquiry.update({
    where: { id: inquiryId },
    data: { internalNotes: internalNotes?.trim() || null },
  });
  revalidatePath(`/dashboard/inquiries/${inquiryId}`);
  return {};
}
