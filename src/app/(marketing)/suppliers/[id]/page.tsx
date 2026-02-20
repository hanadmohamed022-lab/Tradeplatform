import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { getSession } from "@/lib/auth";
import { MessageSupplierButton } from "./MessageSupplierButton";
import { ProfileViewTracker } from "@/components/ViewTracker";
import { ArrowLeft, MapPin, BadgeCheck } from "lucide-react";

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
    <>
      <ProfileViewTracker supplierProfileId={supplier.id} />
    <div className="max-w-3xl">
      <Link
        href="/suppliers"
        className="inline-flex items-center gap-2 text-slate-600 hover:text-slate-900 text-sm font-medium mb-6 transition-colors"
      >
        <ArrowLeft className="size-4" strokeWidth={1.5} />
        Back to suppliers
      </Link>

      <div className="card p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4">
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
                {supplier.companyName}
              </h1>
              {supplier.verified && (
                <span className="inline-flex items-center gap-1 text-xs bg-accent-100 text-accent-700 px-2.5 py-1 rounded-full font-medium">
                  <BadgeCheck className="size-3.5" strokeWidth={2} />
                  Verified
                </span>
              )}
            </div>
            {supplier.location && (
              <p className="flex items-center gap-2 text-slate-500 mt-2">
                <MapPin className="size-4 shrink-0" strokeWidth={1.5} />
                {supplier.location}
              </p>
            )}
            {supplier.description && (
              <p className="text-slate-600 mt-4 leading-relaxed">{supplier.description}</p>
            )}
          </div>
          {session?.role === "BUYER" && (
            <MessageSupplierButton supplierId={supplier.id} buyerId={session.id} />
          )}
        </div>

        <h2 className="font-semibold text-slate-800 mt-8 mb-3">Products</h2>
        {supplier.products.length === 0 ? (
          <p className="text-slate-500 py-4">No products listed yet.</p>
        ) : (
          <ul className="space-y-3">
            {supplier.products.map((p) => (
              <li
                key={p.id}
                className="rounded-lg border border-slate-100 bg-slate-50/50 p-4 flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2"
              >
                <Link
                  href={`/products/${p.id}`}
                  className="group block flex-1 min-w-0"
                >
                <div>
                  <span className="font-medium text-slate-800 group-hover:text-accent-600 transition-colors">{p.name}</span>
                  {p.category && (
                    <span className="text-slate-500 text-sm ml-2">({p.category})</span>
                  )}
                  {p.description && (
                    <p className="text-slate-600 text-sm mt-1">{p.description}</p>
                  )}
                </div>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
    </>
  );
}
