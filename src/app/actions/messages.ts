"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/db";
import { getSession } from "@/lib/auth";

export async function startConversation(buyerId: string, supplierId: string) {
  const buyer = await prisma.user.findUnique({
    where: { id: buyerId },
    select: { role: true },
  });
  if (buyer?.role !== "BUYER") throw new Error("Only buyers can start conversations.");

  const supplier = await prisma.supplierProfile.findUnique({
    where: { id: supplierId },
    select: { id: true },
  });
  if (!supplier) throw new Error("Supplier not found.");

  let conv = await prisma.conversation.findUnique({
    where: {
      buyerId_supplierId: { buyerId, supplierId },
    },
  });
  if (!conv) {
    conv = await prisma.conversation.create({
      data: { buyerId, supplierId },
    });
  }
  revalidatePath("/messages");
  revalidatePath("/dashboard");
  return conv;
}

export async function sendMessage(conversationId: string, body: string) {
  const session = await getSession();
  if (!session) return { error: "You must be logged in." };
  const trimmed = body?.trim();
  if (!trimmed) return { error: "Message cannot be empty." };

  const conv = await prisma.conversation.findUnique({
    where: { id: conversationId },
    include: { buyer: true, supplier: { include: { user: true } } },
  });
  if (!conv) return { error: "Conversation not found." };

  const isBuyer = conv.buyerId === session.id;
  const isSupplier = conv.supplier.userId === session.id;
  if (!isBuyer && !isSupplier) return { error: "Not a participant." };

  await prisma.message.create({
    data: { conversationId, senderId: session.id, body: trimmed },
  });
  revalidatePath(`/messages/${conversationId}`);
  revalidatePath("/messages");
  return {};
}
