"use server";

import { prisma } from "@/lib/db";
import { getSession } from "@/lib/auth";

export async function trackProfileView(supplierProfileId: string) {
  const session = await getSession();
  await prisma.viewEvent.create({
    data: {
      type: "PROFILE_VIEW",
      supplierProfileId,
      viewerId: session?.id ?? undefined,
    },
  });
}

export async function trackProductView(supplierProfileId: string, productId: string) {
  const session = await getSession();
  await prisma.viewEvent.create({
    data: {
      type: "PRODUCT_VIEW",
      supplierProfileId,
      productId,
      viewerId: session?.id ?? undefined,
    },
  });
}
