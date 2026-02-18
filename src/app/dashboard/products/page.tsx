import Link from "next/link";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { ProductList } from "./ProductList";
import { NewProductForm } from "./NewProductForm";

export default async function DashboardProductsPage() {
  const session = await getSession();
  if (!session || session.role !== "SUPPLIER") redirect("/dashboard");

  const profile = await prisma.supplierProfile.findUnique({
    where: { userId: session.id },
  });
  if (!profile) {
    return (
      <div>
        <p className="text-slate-600 mb-4">
          Create your supplier profile first before adding products.
        </p>
        <Link
          href="/dashboard/supplier-profile"
          className="text-slate-800 font-medium hover:underline"
        >
          Go to profile →
        </Link>
      </div>
    );
  }

  const products = await prisma.product.findMany({
    where: { supplierId: profile.id },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-bold text-slate-900 mb-2">My products</h1>
      <p className="text-slate-600 mb-6">Add and manage your product listings.</p>

      <NewProductForm />
      <ProductList products={products} />
    </div>
  );
}
