import Link from "next/link";
import { requireSupplier } from "@/lib/supplier";
import { prisma } from "@/lib/db";
import { ProductList } from "./ProductList";
import { ArrowRight, Plus } from "lucide-react";

export default async function DashboardProductsPage() {
  const { profile } = await requireSupplier();
  if (!profile) {
    return (
      <div>
        <p className="text-slate-600 mb-4">
          Create your supplier profile first before adding products.
        </p>
        <Link
          href="/dashboard/supplier-profile"
          className="inline-flex items-center gap-2 text-accent-600 font-medium hover:gap-3 transition-all"
        >
          Go to profile
          <ArrowRight className="size-4" strokeWidth={2} />
        </Link>
      </div>
    );
  }

  const products = await prisma.product.findMany({
    where: { supplierId: profile.id },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="max-w-5xl">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="font-display text-2xl font-bold text-slate-900">Products</h1>
          <p className="text-slate-600 mt-1">Manage your product listings.</p>
        </div>
        <Link
          href="/dashboard/products/new"
          className="btn-primary inline-flex items-center gap-2 text-sm"
        >
          <Plus className="size-4" strokeWidth={2} />
          Add product
        </Link>
      </div>
      <ProductList products={products} />
    </div>
  );
}
