import Link from "next/link";
import { prisma } from "@/lib/db";

export default async function SuppliersPage() {
  const suppliers = await prisma.supplierProfile.findMany({
    where: { verified: true },
    include: {
      user: { select: { name: true, email: true } },
      _count: { select: { products: true } },
    },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="max-w-4xl">
      <h1 className="text-2xl font-bold text-slate-900 mb-2">Suppliers</h1>
      <p className="text-slate-600 mb-6">Browse verified suppliers.</p>

      {suppliers.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-lg p-8 text-center text-slate-500">
          No verified suppliers yet. Check back later.
        </div>
      ) : (
        <ul className="space-y-4">
          {suppliers.map((s) => (
            <li
              key={s.id}
              className="bg-white border border-slate-200 rounded-lg p-4 flex justify-between items-start"
            >
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="font-semibold text-slate-900">{s.companyName}</h2>
                  <span className="text-xs bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded">
                    Verified
                  </span>
                </div>
                {s.location && (
                  <p className="text-sm text-slate-500 mt-0.5">{s.location}</p>
                )}
                {s.description && (
                  <p className="text-slate-600 text-sm mt-2 line-clamp-2">{s.description}</p>
                )}
                <p className="text-sm text-slate-400 mt-2">{s._count.products} products</p>
              </div>
              <Link
                href={`/suppliers/${s.id}`}
                className="text-slate-800 font-medium text-sm hover:underline shrink-0 ml-4"
              >
                View →
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
