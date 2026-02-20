"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/db";
import { getSession } from "@/lib/auth";
import type { OrderStatus } from "@prisma/client";

export async function updateOrderStatus(orderId: string, status: OrderStatus) {
  const session = await getSession();
  if (!session || session.role !== "SUPPLIER") return { error: "Unauthorized." };

  const order = await prisma.order.findFirst({
    where: { id: orderId, supplier: { userId: session.id } },
  });
  if (!order) return { error: "Order not found." };

  await prisma.order.update({
    where: { id: orderId },
    data: { status },
  });
  revalidatePath("/dashboard");
  revalidatePath("/dashboard/orders");
  return {};
}

export async function updateOrderNotes(orderId: string, notes: string | null) {
  const session = await getSession();
  if (!session || session.role !== "SUPPLIER") return { error: "Unauthorized." };

  const order = await prisma.order.findFirst({
    where: { id: orderId, supplier: { userId: session.id } },
  });
  if (!order) return { error: "Order not found." };

  await prisma.order.update({
    where: { id: orderId },
    data: { notes: notes?.trim() || null },
  });
  revalidatePath("/dashboard/orders");
  return {};
}
