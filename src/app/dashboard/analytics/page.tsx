import { requireSupplier } from "@/lib/supplier";
import { prisma } from "@/lib/db";
import { BarChart3, Eye, FileQuestion, Package, TrendingUp } from "lucide-react";

export default async function AnalyticsPage() {
  const { profile } = await requireSupplier();
  if (!profile) return null;

  const thirtyDaysAgo = new Date();
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

  const [
    profileViews,
    productViews,
    inquiriesCount,
    productViewCounts,
  ] = await Promise.all([
    prisma.viewEvent.count({
      where: {
        supplierProfileId: profile.id,
        type: "PROFILE_VIEW",
        createdAt: { gte: thirtyDaysAgo },
      },
    }),
    prisma.viewEvent.count({
      where: {
        supplierProfileId: profile.id,
        type: "PRODUCT_VIEW",
        createdAt: { gte: thirtyDaysAgo },
      },
    }),
    prisma.inquiry.count({
      where: {
        supplierId: profile.id,
        createdAt: { gte: thirtyDaysAgo },
      },
    }),
    prisma.viewEvent.groupBy({
      by: ["productId"],
      where: {
        supplierProfileId: profile.id,
        type: "PRODUCT_VIEW",
        productId: { not: null },
        createdAt: { gte: thirtyDaysAgo },
      },
      _count: { productId: true },
    }),
  ]);

  const sorted = [...productViewCounts]
    .filter((p) => p.productId)
    .sort((a, b) => (b._count.productId ?? 0) - (a._count.productId ?? 0))
    .slice(0, 5);
  const productIds = sorted.map((p) => p.productId).filter(Boolean) as string[];
  const products = productIds.length
    ? await prisma.product.findMany({
        where: { id: { in: productIds } },
        select: { id: true, name: true },
      })
    : [];
  const productMap = Object.fromEntries(products.map((p) => [p.id, p.name]));
  const conversionRatio =
    profileViews > 0 ? Math.round((inquiriesCount / profileViews) * 100) : 0;

  return (
    <div className="max-w-4xl">
      <h1 className="font-display text-2xl font-bold text-slate-900 mb-2">Analytics</h1>
      <p className="text-slate-600 mb-8">Insights from the last 30 days.</p>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-10">
        <div className="card p-5">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-accent-100 p-3">
              <Eye className="size-6 text-accent-600" strokeWidth={1.5} />
            </div>
            <div>
              <p className="text-2xl font-bold text-slate-900">{profileViews}</p>
              <p className="text-sm text-slate-500">Profile views</p>
            </div>
          </div>
        </div>
        <div className="card p-5">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-slate-100 p-3">
              <Package className="size-6 text-slate-600" strokeWidth={1.5} />
            </div>
            <div>
              <p className="text-2xl font-bold text-slate-900">{productViews}</p>
              <p className="text-sm text-slate-500">Product views</p>
            </div>
          </div>
        </div>
        <div className="card p-5">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-slate-100 p-3">
              <FileQuestion className="size-6 text-slate-600" strokeWidth={1.5} />
            </div>
            <div>
              <p className="text-2xl font-bold text-slate-900">{inquiriesCount}</p>
              <p className="text-sm text-slate-500">Inquiries</p>
            </div>
          </div>
        </div>
        <div className="card p-5">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-slate-100 p-3">
              <TrendingUp className="size-6 text-slate-600" strokeWidth={1.5} />
            </div>
            <div>
              <p className="text-2xl font-bold text-slate-900">{conversionRatio}%</p>
              <p className="text-sm text-slate-500">Conversion ratio</p>
            </div>
          </div>
        </div>
      </section>

      <section className="card p-6">
        <h2 className="font-semibold text-slate-900 mb-4 flex items-center gap-2">
          <BarChart3 className="size-5" strokeWidth={1.5} />
          Top performing products
        </h2>
        {sorted.length === 0 ? (
          <p className="text-slate-500 text-sm">No product views in the last 30 days.</p>
        ) : (
          <ul className="space-y-3">
            {sorted.map((p) => {
              const name = p.productId ? productMap[p.productId] ?? "Unknown" : "—";
              const count = p._count.productId;
              return (
                <li key={p.productId ?? "nil"} className="flex justify-between items-center">
                  <span className="text-slate-800 font-medium truncate max-w-[200px]">{name}</span>
                  <span className="text-slate-500 text-sm">{count} views</span>
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </div>
  );
}
