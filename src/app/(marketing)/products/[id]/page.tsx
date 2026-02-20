import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { getSession } from "@/lib/auth";
import { MessageSupplierButton } from "@/app/(marketing)/suppliers/[id]/MessageSupplierButton";
import { ProductViewTracker } from "@/components/ViewTracker";
import { ArrowLeft, BadgeCheck, Package, Ruler, Wrench, ShoppingCart, Clock, CreditCard, Truck, Box } from "lucide-react";

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const session = await getSession();
  const product = await prisma.product.findUnique({
    where: { id },
    include: {
      supplier: {
        include: { user: { select: { name: true } } },
      },
    },
  });

  if (!product) notFound();

  const specs = product.specifications
    ? parseSpecifications(product.specifications)
    : [];
  const uses = product.uses ? product.uses.split("\n").filter(Boolean) : [];

  return (
    <>
      <ProductViewTracker supplierProfileId={product.supplierId} productId={product.id} />
    <div className="max-w-3xl">
      <Link
        href="/products"
        className="inline-flex items-center gap-2 text-slate-600 hover:text-slate-900 text-sm font-medium mb-6 transition-colors"
      >
        <ArrowLeft className="size-4" strokeWidth={1.5} />
        Back to products
      </Link>

      <div className="card overflow-hidden p-0">
        {/* Product image */}
        <div className="aspect-video bg-slate-100 relative">
          {product.imageUrl ? (
            <Image
              src={product.imageUrl}
              alt={product.name}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 672px"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-slate-400">
              <Package className="size-16" strokeWidth={1} />
            </div>
          )}
        </div>

        <div className="p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4">
            <div>
              {product.category && (
                <span className="text-sm text-accent-600 font-medium">
                  {product.category}
                </span>
              )}
              <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 mt-1">
                {product.name}
              </h1>
              <Link
                href={`/suppliers/${product.supplier.id}`}
                className="inline-flex items-center gap-2 mt-2 text-slate-600 hover:text-accent-600 transition-colors"
              >
                by {product.supplier.companyName}
                {product.supplier.verified && (
                  <BadgeCheck className="size-4 text-accent-600" strokeWidth={2} />
                )}
              </Link>
            </div>
            {session?.role === "BUYER" && (
              <MessageSupplierButton
                supplierId={product.supplier.id}
                buyerId={session.id}
              />
            )}
          </div>

          {product.description && (
            <p className="text-slate-600 mt-6 leading-relaxed">
              {product.description}
            </p>
          )}

          {/* B2B Trade Information */}
          {(product.minimumOrderQty || product.price || product.leadTime || product.paymentTerms || product.shippingTerms || product.stockStatus) && (
            <section className="mt-8 grid gap-4 sm:grid-cols-2">
              {product.minimumOrderQty && (
                <div className="flex items-start gap-3 p-4 bg-slate-50 rounded-lg border border-slate-100">
                  <ShoppingCart className="size-5 text-accent-600 shrink-0 mt-0.5" strokeWidth={1.5} />
                  <div>
                    <p className="text-xs text-slate-500 font-medium">Minimum Order Quantity</p>
                    <p className="text-slate-900 font-semibold mt-0.5">
                      {product.minimumOrderQty} {product.unit || "units"}
                    </p>
                  </div>
                </div>
              )}
              {product.price && (
                <div className="flex items-start gap-3 p-4 bg-slate-50 rounded-lg border border-slate-100">
                  <CreditCard className="size-5 text-accent-600 shrink-0 mt-0.5" strokeWidth={1.5} />
                  <div>
                    <p className="text-xs text-slate-500 font-medium">Price</p>
                    <p className="text-slate-900 font-semibold mt-0.5">{product.price}</p>
                  </div>
                </div>
              )}
              {product.leadTime && (
                <div className="flex items-start gap-3 p-4 bg-slate-50 rounded-lg border border-slate-100">
                  <Clock className="size-5 text-accent-600 shrink-0 mt-0.5" strokeWidth={1.5} />
                  <div>
                    <p className="text-xs text-slate-500 font-medium">Lead Time</p>
                    <p className="text-slate-900 font-semibold mt-0.5">{product.leadTime}</p>
                  </div>
                </div>
              )}
              {product.stockStatus && (
                <div className="flex items-start gap-3 p-4 bg-slate-50 rounded-lg border border-slate-100">
                  <Box className="size-5 text-accent-600 shrink-0 mt-0.5" strokeWidth={1.5} />
                  <div>
                    <p className="text-xs text-slate-500 font-medium">Stock Status</p>
                    <p className="text-slate-900 font-semibold mt-0.5">{product.stockStatus}</p>
                  </div>
                </div>
              )}
              {product.paymentTerms && (
                <div className="flex items-start gap-3 p-4 bg-slate-50 rounded-lg border border-slate-100 sm:col-span-2">
                  <CreditCard className="size-5 text-accent-600 shrink-0 mt-0.5" strokeWidth={1.5} />
                  <div>
                    <p className="text-xs text-slate-500 font-medium">Payment Terms</p>
                    <p className="text-slate-900 text-sm mt-0.5">{product.paymentTerms}</p>
                  </div>
                </div>
              )}
              {product.shippingTerms && (
                <div className="flex items-start gap-3 p-4 bg-slate-50 rounded-lg border border-slate-100 sm:col-span-2">
                  <Truck className="size-5 text-accent-600 shrink-0 mt-0.5" strokeWidth={1.5} />
                  <div>
                    <p className="text-xs text-slate-500 font-medium">Shipping Terms</p>
                    <p className="text-slate-900 text-sm mt-0.5">{product.shippingTerms}</p>
                  </div>
                </div>
              )}
            </section>
          )}

          {specs.length > 0 && (
            <section className="mt-8">
              <h2 className="font-semibold text-slate-800 flex items-center gap-2 mb-3">
                <Ruler className="size-4" strokeWidth={1.5} />
                Specifications
              </h2>
              <dl className="grid gap-2 sm:grid-cols-2">
                {specs.map(([key, value]) => (
                  <div
                    key={key}
                    className="flex justify-between gap-4 py-2 border-b border-slate-100"
                  >
                    <dt className="text-slate-500 text-sm">{key}</dt>
                    <dd className="text-slate-800 text-sm font-medium text-right">
                      {value}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>
          )}

          {uses.length > 0 && (
            <section className="mt-8">
              <h2 className="font-semibold text-slate-800 flex items-center gap-2 mb-3">
                <Wrench className="size-4" strokeWidth={1.5} />
                Common uses
              </h2>
              <ul className="space-y-2">
                {uses.map((use, i) => (
                  <li
                    key={i}
                    className="text-slate-600 text-sm flex items-start gap-2"
                  >
                    <span className="text-accent-500 mt-0.5">•</span>
                    {use}
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </div>
    </div>
    </>
  );
}

function parseSpecifications(specs: string): [string, string][] {
  return specs
    .split("\n")
    .filter(Boolean)
    .map((line): [string, string] => {
      const colon = line.indexOf(":");
      if (colon === -1) return [line.trim(), ""];
      return [line.slice(0, colon).trim(), line.slice(colon + 1).trim()];
    })
    .filter(([k]) => k) as [string, string][];
}
