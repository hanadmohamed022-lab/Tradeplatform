"use client";

import { useRouter } from "next/navigation";
import { deleteProduct } from "@/app/actions/products";
import type { Product } from "@prisma/client";

export function ProductList({ products }: { products: Product[] }) {
  const router = useRouter();

  async function handleDelete(id: string) {
    if (!confirm("Delete this product?")) return;
    await deleteProduct(id);
    router.refresh();
  }

  if (products.length === 0) {
    return (
      <div className="bg-white border border-slate-200 rounded-lg p-6 text-center text-slate-500">
        No products yet. Add one above.
      </div>
    );
  }

  return (
    <ul className="space-y-2">
      {products.map((p) => (
        <li
          key={p.id}
          className="bg-white border border-slate-200 rounded-lg p-4 flex justify-between items-start"
        >
          <div>
            <span className="font-medium text-slate-800">{p.name}</span>
            {p.category && (
              <span className="text-slate-500 text-sm ml-2">({p.category})</span>
            )}
            {p.description && (
              <p className="text-slate-600 text-sm mt-0.5">{p.description}</p>
            )}
          </div>
          <button
            type="button"
            onClick={() => handleDelete(p.id)}
            className="text-red-600 hover:text-red-800 text-sm"
          >
            Delete
          </button>
        </li>
      ))}
    </ul>
  );
}
