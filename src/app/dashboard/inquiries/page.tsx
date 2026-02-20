import Link from "next/link";
import { requireSupplier } from "@/lib/supplier";
import { prisma } from "@/lib/db";
import { FileQuestion, ArrowRight } from "lucide-react";

export default async function InquiriesPage() {
  const { profile } = await requireSupplier();
  if (!profile) return null;

  const inquiries = await prisma.inquiry.findMany({
    where: { supplierId: profile.id },
    include: {
      buyer: { select: { id: true, name: true, email: true } },
      product: { select: { id: true, name: true } },
    },
    orderBy: { updatedAt: "desc" },
  });

  const newInquiries = inquiries.filter((i) => i.status === "NEW");
  const activeInquiries = inquiries.filter((i) => i.status === "ACTIVE");
  const closedInquiries = inquiries.filter((i) => i.status === "CLOSED");

  return (
    <div className="max-w-4xl">
      <h1 className="font-display text-2xl font-bold text-slate-900 mb-2">Inquiries</h1>
      <p className="text-slate-600 mb-8">Manage leads and buyer requests.</p>

      <InquiriesTabs
        newInquiries={newInquiries}
        activeInquiries={activeInquiries}
        closedInquiries={closedInquiries}
      />
    </div>
  );
}

function InquiriesTabs({
  newInquiries,
  activeInquiries,
  closedInquiries,
}: {
  newInquiries: Array<{ id: string; subject: string; updatedAt: Date; buyer: { name: string | null; email: string }; product: { name: string } | null }>;
  activeInquiries: Array<{ id: string; subject: string; updatedAt: Date; buyer: { name: string | null; email: string }; product: { name: string } | null }>;
  closedInquiries: Array<{ id: string; subject: string; updatedAt: Date; buyer: { name: string | null; email: string }; product: { name: string } | null }>;
}) {
  return (
    <div className="space-y-6">
      <div className="flex gap-2 border-b border-slate-200">
        <TabHeader label="New" count={newInquiries.length} />
        <TabHeader label="Active" count={activeInquiries.length} />
        <TabHeader label="Closed" count={closedInquiries.length} />
      </div>

      <section>
        <h2 className="font-semibold text-slate-900 mb-3">New</h2>
        {newInquiries.length === 0 ? (
          <EmptyInquiries />
        ) : (
          <InquiryList items={newInquiries} />
        )}
      </section>
      <section>
        <h2 className="font-semibold text-slate-900 mb-3">Active</h2>
        {activeInquiries.length === 0 ? (
          <p className="text-slate-500 text-sm">No active inquiries.</p>
        ) : (
          <InquiryList items={activeInquiries} />
        )}
      </section>
      <section>
        <h2 className="font-semibold text-slate-900 mb-3">Closed</h2>
        {closedInquiries.length === 0 ? (
          <p className="text-slate-500 text-sm">No closed inquiries.</p>
        ) : (
          <InquiryList items={closedInquiries} />
        )}
      </section>
    </div>
  );
}

function TabHeader({ label, count }: { label: string; count: number }) {
  return (
    <div className="px-4 py-2 text-sm font-medium text-slate-600">
      {label} {count > 0 && <span className="text-slate-400">({count})</span>}
    </div>
  );
}

function InquiryList({
  items,
}: {
  items: Array<{ id: string; subject: string; updatedAt: Date; buyer: { name: string | null; email: string }; product: { name: string } | null }>;
}) {
  return (
    <ul className="space-y-2">
      {items.map((i) => (
        <li key={i.id}>
          <Link
            href={`/dashboard/inquiries/${i.id}`}
            className="card p-4 flex justify-between items-center group"
          >
            <div>
              <p className="font-medium text-slate-900 group-hover:text-accent-600 transition-colors">
                {i.subject}
              </p>
              <p className="text-sm text-slate-500 mt-0.5">
                {i.buyer?.name || i.buyer?.email} · {i.product?.name ?? "—"} ·{" "}
                {i.updatedAt.toLocaleDateString()}
              </p>
            </div>
            <ArrowRight className="size-4 text-slate-400 group-hover:text-accent-600 shrink-0" />
          </Link>
        </li>
      ))}
    </ul>
  );
}

function EmptyInquiries() {
  return (
    <div className="card p-12 text-center text-slate-500">
      <FileQuestion className="size-12 mx-auto text-slate-300 mb-4" strokeWidth={1} />
      <p className="font-medium">No new inquiries</p>
      <p className="text-sm mt-1">
        Inquiries appear when buyers request quotes or ask about your products.
      </p>
      <p className="text-sm mt-2">
        Add products and promote your catalog so buyers can find you.
      </p>
      <Link href="/dashboard/products" className="btn-secondary inline-flex mt-4 text-sm">
        Manage products
      </Link>
    </div>
  );
}
