import Link from "next/link";
import { requireSupplier } from "@/lib/supplier";
import { prisma } from "@/lib/db";
import { OrderStatusSelect } from "./OrderStatusSelect";
import { ShoppingCart } from "lucide-react";

const STATUS_LABELS: Record<string, string> = {
  PENDING: "Pending",
  CONFIRMED: "Confirmed",
  IN_FULFILLMENT: "In Fulfillment",
  SHIPPED: "Shipped",
  COMPLETED: "Completed",
  CANCELED: "Canceled",
};

export default async function OrdersPage() {
  const { profile } = await requireSupplier();
  if (!profile) return null;

  const orders = await prisma.order.findMany({
    where: { supplierId: profile.id },
    include: {
      buyer: { select: { name: true, email: true } },
      inquiry: { select: { id: true, subject: true } },
    },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="max-w-4xl">
      <h1 className="font-display text-2xl font-bold text-slate-900 mb-2">Orders</h1>
      <p className="text-slate-600 mb-8">Track and manage your orders.</p>

      {orders.length === 0 ? (
        <div className="card p-12 text-center text-slate-500">
          <ShoppingCart className="size-12 mx-auto text-slate-300 mb-4" strokeWidth={1} />
          <p className="font-medium">No orders yet</p>
          <p className="text-sm mt-1">
            Orders will appear here when buyers confirm purchases from inquiries.
          </p>
          <Link href="/dashboard/inquiries" className="btn-secondary inline-flex mt-4 text-sm">
            View inquiries
          </Link>
        </div>
      ) : (
        <div className="card overflow-hidden p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50/50">
                  <th className="text-left p-4 font-medium text-slate-700">Buyer</th>
                  <th className="text-left p-4 font-medium text-slate-700">Status</th>
                  <th className="text-left p-4 font-medium text-slate-700">Inquiry</th>
                  <th className="text-left p-4 font-medium text-slate-700">Created</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((o) => (
                  <tr key={o.id} className="border-b border-slate-50 hover:bg-slate-50/50">
                    <td className="p-4">
                      <p className="font-medium text-slate-900">
                        {o.buyer?.name || o.buyer?.email}
                      </p>
                      <p className="text-slate-500 text-xs">{o.buyer?.email}</p>
                    </td>
                    <td className="p-4">
                      <OrderStatusSelect orderId={o.id} status={o.status} />
                    </td>
                    <td className="p-4">
                      {o.inquiry ? (
                        <Link
                          href={`/dashboard/inquiries/${o.inquiry.id}`}
                          className="text-accent-600 hover:underline"
                        >
                          {o.inquiry.subject}
                        </Link>
                      ) : (
                        <span className="text-slate-400">—</span>
                      )}
                    </td>
                    <td className="p-4 text-slate-600">
                      {o.createdAt.toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
