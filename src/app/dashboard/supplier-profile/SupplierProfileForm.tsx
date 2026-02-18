"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { saveSupplierProfile } from "@/app/actions/supplier-profile";
import type { SupplierProfile } from "@prisma/client";

export function SupplierProfileForm({
  profile,
}: {
  profile: SupplierProfile | null;
}) {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    const formData = new FormData(e.currentTarget);
    const result = await saveSupplierProfile(formData);
    if (result?.error) {
      setError(result.error);
      return;
    }
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white border border-slate-200 rounded-lg p-6 space-y-4">
      {error && (
        <div className="bg-red-50 text-red-700 px-3 py-2 rounded-lg text-sm">
          {error}
        </div>
      )}
      <div>
        <label htmlFor="companyName" className="block text-sm font-medium text-slate-700 mb-1">
          Company name *
        </label>
        <input
          id="companyName"
          name="companyName"
          defaultValue={profile?.companyName ?? ""}
          required
          className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-slate-400 focus:border-slate-400"
        />
      </div>
      <div>
        <label htmlFor="description" className="block text-sm font-medium text-slate-700 mb-1">
          Description
        </label>
        <textarea
          id="description"
          name="description"
          defaultValue={profile?.description ?? ""}
          rows={3}
          className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-slate-400 focus:border-slate-400"
        />
      </div>
      <div>
        <label htmlFor="location" className="block text-sm font-medium text-slate-700 mb-1">
          Location
        </label>
        <input
          id="location"
          name="location"
          defaultValue={profile?.location ?? ""}
          className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-slate-400 focus:border-slate-400"
        />
      </div>
      <button
        type="submit"
        className="bg-slate-800 text-white px-4 py-2 rounded-lg hover:bg-slate-700 font-medium"
      >
        {profile ? "Update profile" : "Create profile"}
      </button>
    </form>
  );
}
