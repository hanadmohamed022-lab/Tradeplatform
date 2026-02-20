"use client";

import { useRouter } from "next/navigation";
import { updateOrderStatus } from "@/app/actions/orders";
import type { OrderStatus } from "@prisma/client";

const STATUS_OPTIONS: OrderStatus[] = [
  "PENDING",
  "CONFIRMED",
  "IN_FULFILLMENT",
  "SHIPPED",
  "COMPLETED",
  "CANCELED",
];

const STATUS_LABELS: Record<OrderStatus, string> = {
  PENDING: "Pending",
  CONFIRMED: "Confirmed",
  IN_FULFILLMENT: "In Fulfillment",
  SHIPPED: "Shipped",
  COMPLETED: "Completed",
  CANCELED: "Canceled",
};

export function OrderStatusSelect({
  orderId,
  status,
}: {
  orderId: string;
  status: OrderStatus;
}) {
  const router = useRouter();

  async function handleChange(newStatus: OrderStatus) {
    await updateOrderStatus(orderId, newStatus);
    router.refresh();
  }

  return (
    <select
      value={status}
      onChange={(e) => handleChange(e.target.value as OrderStatus)}
      className="border border-slate-200 rounded-lg px-2 py-1 text-xs focus:ring-2 focus:ring-accent-500 focus:border-accent-500"
    >
      {STATUS_OPTIONS.map((s) => (
        <option key={s} value={s}>
          {STATUS_LABELS[s]}
        </option>
      ))}
    </select>
  );
}
