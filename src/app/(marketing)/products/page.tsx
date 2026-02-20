import { prisma } from "@/lib/db";
import { ProductCard } from "@/components/ProductCard";
import { EmptyState } from "@/components/EmptyState";
import { Package } from "lucide-react";

export default async function ProductsPage() {
  const products = await prisma.product.findMany({
    include: {
      supplier: {
        select: { id: true, companyName: true, verified: true },
      },
    },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="font-display text-4xl font-bold text-primary-navy mb-3">Products</h1>
        <p className="text-lg text-slate-600">Browse all products from verified suppliers.</p>
      </div>

      {products.length === 0 ? (
        <EmptyState
          icon={Package}
          title="No products yet"
          description="Suppliers will list their products here. Check back soon."
        />
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((p) => (
            <ProductCard
              key={p.id}
              id={p.id}
              name={p.name}
              category={p.category}
              description={p.description}
              supplierName={p.supplier.companyName}
              supplierId={p.supplier.id}
              verified={p.supplier.verified}
              price={p.price}
              minimumOrderQty={p.minimumOrderQty}
              unit={p.unit}
              imageUrl={p.imageUrl}
            />
          ))}
        </div>
      )}
    </div>
  );
}
