"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { MessageCircle } from "lucide-react";
import { startConversation } from "@/app/actions/messages";

export function MessageSupplierButton({
  supplierId,
  buyerId,
}: {
  supplierId: string;
  buyerId: string;
}) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function handleClick() {
    setLoading(true);
    try {
      const conv = await startConversation(buyerId, supplierId);
      router.push(`/messages/${conv.id}`);
      router.refresh();
    } finally {
      setLoading(false);
    }
  }

  return (
    <button
      onClick={handleClick}
      disabled={loading}
      className="btn-primary inline-flex items-center gap-2 shrink-0 disabled:opacity-70 disabled:cursor-not-allowed"
    >
      {loading ? (
        <span className="size-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
      ) : (
        <MessageCircle className="size-4" strokeWidth={1.5} />
      )}
      Message supplier
    </button>
  );
}
