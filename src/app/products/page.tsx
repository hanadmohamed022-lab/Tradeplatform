import Link from "next/link";
import { prisma } from "@/lib/db";

export default async function ProductsPage() {
  const products = await prisma.product.findMany({
    include: {
      supplier: {
        include: { user: { select: { name: true } } },
      },
    },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="max-w-4xl">
      <h1 className="text-2xl font-bold text-slate-900 mb-2">Products</h1>
      <p className="text-slate-600 mb-6">Browse all products from suppliers.</p>

      {products.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-lg p-8 text-center text-slate-500">
          No products listed yet.
        </div>
      ) : (
        <ul className="space-y-4">
          {products.map((p) => (
            <li
              key={p.id}
              className="bg-white border border-slate-200 rounded-lg p-4 flex justify-between items-start"
            >
              <div>
                <h2 className="font-semibold text-slate-900">{p.name}</h2>
                {p.category && (
                  <span className="text-sm text-slate-500">{p.category}</span>
                )}
                {p.description && (
                  <p className="text-slate-600 text-sm mt-1 line-clamp-2">{p.description}</p>
                )}
                <p className="text-sm text-slate-400 mt-2">
                  by {p.supplier.companyName}
                  {p.supplier.verified && (
                    <span className="text-emerald-600 ml-1">✓</span>
                  )}
                </p>
              </div>
              <Link
                href={`/suppliers/${p.supplierId}`}
                className="text-slate-800 font-medium text-sm hover:underline shrink-0 ml-4"
              >
                View supplier →
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
