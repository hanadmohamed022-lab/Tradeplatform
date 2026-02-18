"use client";

import { useRouter } from "next/navigation";
import { startConversation } from "@/app/actions/messages";

export function MessageSupplierButton({
  supplierId,
  buyerId,
}: {
  supplierId: string;
  buyerId: string;
}) {
  const router = useRouter();

  async function handleClick() {
    const conv = await startConversation(buyerId, supplierId);
    router.push(`/messages/${conv.id}`);
    router.refresh();
  }

  return (
    <button
      onClick={handleClick}
      className="bg-slate-800 text-white px-4 py-2 rounded-lg hover:bg-slate-700 text-sm font-medium"
    >
      Message supplier
    </button>
  );
}
