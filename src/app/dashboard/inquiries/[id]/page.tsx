import Link from "next/link";
import { notFound } from "next/navigation";
import { requireSupplier } from "@/lib/supplier";
import { prisma } from "@/lib/db";
import { InquiryDetailClient } from "./InquiryDetailClient";
import { ArrowLeft } from "lucide-react";

export default async function InquiryDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const { profile } = await requireSupplier();
  if (!profile) notFound();

  const inquiry = await prisma.inquiry.findFirst({
    where: { id, supplierId: profile.id },
    include: {
      buyer: { select: { id: true, name: true, email: true } },
      product: { select: { id: true, name: true } },
    },
  });
  if (!inquiry) notFound();

  return (
    <div className="max-w-4xl">
      <Link
        href="/dashboard/inquiries"
        className="inline-flex items-center gap-2 text-slate-600 hover:text-slate-900 text-sm font-medium mb-6 transition-colors"
      >
        <ArrowLeft className="size-4" strokeWidth={1.5} />
        Back to inquiries
      </Link>
      <h1 className="font-display text-2xl font-bold text-slate-900 mb-8">{inquiry.subject}</h1>

      <div className="grid gap-6 lg:grid-cols-[1fr,320px]">
        <div className="space-y-6">
          <div className="card p-6">
            <h2 className="font-semibold text-slate-900 mb-4">Message</h2>
            <p className="text-slate-700 whitespace-pre-wrap">{inquiry.message}</p>
            {(inquiry.quantity || inquiry.targetPrice) && (
              <div className="mt-4 pt-4 border-t border-slate-100 grid gap-2 text-sm">
                {inquiry.quantity && (
                  <p>
                    <span className="text-slate-500">Quantity:</span> {inquiry.quantity}
                  </p>
                )}
                {inquiry.targetPrice && (
                  <p>
                    <span className="text-slate-500">Target price:</span> {inquiry.targetPrice}
                  </p>
                )}
              </div>
            )}
          </div>
        </div>

        <div className="space-y-6">
          <div className="card p-6">
            <h2 className="font-semibold text-slate-900 mb-4">Buyer</h2>
            <p className="font-medium text-slate-800">{inquiry.buyer?.name || inquiry.buyer?.email}</p>
            <p className="text-sm text-slate-500">{inquiry.buyer?.email}</p>
            <Link
              href={`/messages`}
              className="inline-flex mt-3 text-accent-600 text-sm font-medium hover:underline"
            >
              Message buyer
            </Link>
          </div>

          {inquiry.product && (
            <div className="card p-6">
              <h2 className="font-semibold text-slate-900 mb-2">Product</h2>
              <Link
                href={`/products/${inquiry.product.id}`}
                className="text-accent-600 hover:underline"
              >
                {inquiry.product.name}
              </Link>
            </div>
          )}

          <InquiryDetailClient inquiry={inquiry} />
        </div>
      </div>
    </div>
  );
}
