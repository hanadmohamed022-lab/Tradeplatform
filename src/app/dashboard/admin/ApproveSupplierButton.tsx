"use client";

import { useRouter } from "next/navigation";
import { approveSupplier, unverifySupplier } from "@/app/actions/admin";

export function ApproveSupplierButton({
  supplierId,
  action,
}: {
  supplierId: string;
  action: "approve" | "unverify";
}) {
  const router = useRouter();

  async function handleClick() {
    if (action === "approve") {
      await approveSupplier(supplierId);
    } else {
      await unverifySupplier(supplierId);
    }
    router.refresh();
  }

  return (
    <button
      onClick={handleClick}
      className={
        action === "approve"
          ? "bg-accent-600 text-white px-3 py-1.5 rounded-xl text-sm font-medium hover:bg-accent-700 transition-colors"
          : "bg-slate-200 text-slate-700 px-3 py-1.5 rounded-xl text-sm font-medium hover:bg-slate-300 transition-colors"
      }
    >
      {action === "approve" ? "Approve" : "Unverify"}
    </button>
  );
}
