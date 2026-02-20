import { prisma } from "@/lib/db";
import { SuppliersPageClient } from "./SuppliersPageClient";

export default async function SuppliersPage() {
  const suppliers = await prisma.supplierProfile.findMany({
    where: { verified: true },
    include: {
      _count: { select: { products: true } },
    },
    orderBy: { createdAt: "desc" },
  });

  return <SuppliersPageClient suppliers={suppliers} />;
}
