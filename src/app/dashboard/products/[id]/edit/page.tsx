import Link from "next/link";
import { notFound } from "next/navigation";
import { requireSupplier } from "@/lib/supplier";
import { prisma } from "@/lib/db";
import { ProductForm } from "../../ProductForm";
import { ArrowLeft } from "lucide-react";

export default async function EditProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const { profile } = await requireSupplier();
  if (!profile) notFound();

  const product = await prisma.product.findFirst({
    where: { id, supplierId: profile.id },
  });
  if (!product) notFound();

  return (
    <div className="max-w-2xl">
      <Link
        href="/dashboard/products"
        className="inline-flex items-center gap-2 text-slate-600 hover:text-slate-900 text-sm font-medium mb-6 transition-colors"
      >
        <ArrowLeft className="size-4" strokeWidth={1.5} />
        Back to products
      </Link>
      <h1 className="font-display text-2xl font-bold text-slate-900 mb-2">Edit product</h1>
      <p className="text-slate-600 mb-8">{product.name}</p>
      <ProductForm product={product} />
    </div>
  );
}
