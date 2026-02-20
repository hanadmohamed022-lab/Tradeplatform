import Link from "next/link";
import { requireSupplier } from "@/lib/supplier";
import { ProductForm } from "../ProductForm";
import { ArrowLeft } from "lucide-react";

export default async function NewProductPage() {
  const { session, profile } = await requireSupplier();
  if (!profile) {
    return (
      <div>
        <p className="text-slate-600 mb-4">Create your supplier profile first before adding products.</p>
        <Link
          href="/dashboard/supplier-profile"
          className="inline-flex items-center gap-2 text-accent-600 font-medium hover:gap-3 transition-all"
        >
          Go to profile
          <ArrowLeft className="size-4" strokeWidth={2} />
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-2xl">
      <Link
        href="/dashboard/products"
        className="inline-flex items-center gap-2 text-slate-600 hover:text-slate-900 text-sm font-medium mb-6 transition-colors"
      >
        <ArrowLeft className="size-4" strokeWidth={1.5} />
        Back to products
      </Link>
      <h1 className="font-display text-2xl font-bold text-slate-900 mb-2">Add product</h1>
      <p className="text-slate-600 mb-8">Create a new product listing for buyers.</p>
      <ProductForm />
    </div>
  );
}
