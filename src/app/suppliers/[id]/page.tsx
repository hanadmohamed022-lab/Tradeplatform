import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { getSession } from "@/lib/auth";
import { MessageSupplierButton } from "./MessageSupplierButton";

export default async function SupplierDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const session = await getSession();
  const supplier = await prisma.supplierProfile.findUnique({
    where: { id },
    include: {
      user: { select: { name: true, email: true } },
      products: true,
    },
  });

  if (!supplier) notFound();

  return (
    <div className="max-w-3xl">
      <Link href="/suppliers" className="text-slate-600 hover:underline text-sm mb-4 inline-block">
        ← Suppliers
      </Link>
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold text-slate-900">{supplier.companyName}</h1>
            {supplier.verified && (
              <span className="text-xs bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded">
                Verified
              </span>
            )}
          </div>
          {supplier.location && (
            <p className="text-slate-500 mt-1">{supplier.location}</p>
          )}
          {supplier.description && (
            <p className="text-slate-600 mt-4">{supplier.description}</p>
          )}
        </div>
        {session?.role === "BUYER" && (
          <MessageSupplierButton supplierId={supplier.id} buyerId={session.id} />
        )}
      </div>

      <h2 className="text-lg font-semibold text-slate-800 mt-8 mb-2">Products</h2>
      {supplier.products.length === 0 ? (
        <p className="text-slate-500">No products listed yet.</p>
      ) : (
        <ul className="space-y-2">
          {supplier.products.map((p) => (
            <li
              key={p.id}
              className="bg-white border border-slate-200 rounded-lg p-3 flex justify-between"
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
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
