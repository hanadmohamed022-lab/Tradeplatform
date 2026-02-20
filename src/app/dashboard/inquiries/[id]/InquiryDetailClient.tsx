"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { updateInquiryStatus, updateInquiryNotes } from "@/app/actions/inquiries";
import type { InquiryStatus } from "@prisma/client";

export function InquiryDetailClient({
  inquiry,
}: {
  inquiry: {
    id: string;
    status: InquiryStatus;
    internalNotes: string | null;
  };
}) {
  const router = useRouter();
  const [status, setStatus] = useState(inquiry.status);
  const [notes, setNotes] = useState(inquiry.internalNotes ?? "");
  const [saving, setSaving] = useState(false);

  async function handleStatusChange(newStatus: InquiryStatus) {
    setSaving(true);
    await updateInquiryStatus(inquiry.id, newStatus);
    setStatus(newStatus);
    setSaving(false);
    router.refresh();
  }

  async function handleNotesBlur() {
    const v = notes.trim();
    if (v === (inquiry.internalNotes ?? "")) return;
    setSaving(true);
    await updateInquiryNotes(inquiry.id, v || null);
    setSaving(false);
    router.refresh();
  }

  return (
    <div className="card p-6 space-y-4">
      <h2 className="font-semibold text-slate-900">Status</h2>
      <select
        value={status}
        onChange={(e) => handleStatusChange(e.target.value as InquiryStatus)}
        disabled={saving}
        className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-accent-500 focus:border-accent-500 disabled:opacity-50"
      >
        <option value="NEW">New</option>
        <option value="ACTIVE">Active</option>
        <option value="CLOSED">Closed</option>
      </select>

      <div>
        <label htmlFor="internalNotes" className="block font-semibold text-slate-900 mb-2">
          Internal notes
        </label>
        <textarea
          id="internalNotes"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          onBlur={handleNotesBlur}
          placeholder="Private notes (not visible to buyer)"
          rows={3}
          className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-accent-500 focus:border-accent-500"
        />
      </div>

      <Link
        href="/messages"
        className="btn-primary inline-flex text-sm w-full justify-center"
      >
        Reply to buyer
      </Link>
    </div>
  );
}
