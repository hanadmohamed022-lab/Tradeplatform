import { prisma } from "@/lib/db";
import { SupplierCard } from "./SupplierCard";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export async function FeaturedSuppliers() {
  const suppliers = await prisma.supplierProfile.findMany({
    where: { verified: true },
    include: {
      _count: { select: { products: true } },
    },
    orderBy: { createdAt: "desc" },
    take: 6,
  });

  if (suppliers.length === 0) return null;

  return (
    <section className="section-spacing bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-12">
          <div>
            <h2 className="font-display text-4xl font-bold text-primary-navy mb-3">
              Featured Suppliers
            </h2>
            <p className="text-lg text-slate-600">
              Trusted partners ready to work with you
            </p>
          </div>
          <Link
            href="/suppliers"
            className="hidden sm:flex items-center gap-2 text-emerald-600 font-semibold hover:gap-3 transition-all"
          >
            View All
            <ArrowRight className="size-5" strokeWidth={2} />
          </Link>
        </div>

        <ul className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {suppliers.map((s) => (
            <SupplierCard
              key={s.id}
              id={s.id}
              companyName={s.companyName}
              location={s.location}
              description={s.description}
              productCount={s._count.products}
              verified={s.verified}
            />
          ))}
        </ul>

        <div className="mt-8 text-center sm:hidden">
          <Link
            href="/suppliers"
            className="btn-secondary inline-flex items-center gap-2"
          >
            View All Suppliers
            <ArrowRight className="size-5" strokeWidth={2} />
          </Link>
        </div>
      </div>
    </section>
  );
}
