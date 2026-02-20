"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { submitVerification } from "@/app/actions/verification";

export function VerificationForm({
  submission,
}: {
  submission: { registrationNumber: string | null; documentUrls: string | null } | null;
}) {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setSuccess(false);
    const formData = new FormData(e.currentTarget);
    const result = await submitVerification(formData);
    if (result?.error) {
      setError(result.error);
      return;
    }
    setSuccess(true);
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} className="card p-6 space-y-4">
      <h2 className="font-semibold text-slate-900">Submit for verification</h2>
      {error && (
        <div className="bg-red-50 text-red-700 px-4 py-3 rounded-xl text-sm">
          {error}
        </div>
      )}
      {success && (
        <div className="bg-accent-50 text-accent-800 px-4 py-3 rounded-xl text-sm">
          Submission received. Our team will review your application.
        </div>
      )}
      <div>
        <label htmlFor="registrationNumber" className="block text-sm font-medium text-slate-700 mb-1">
          Company registration number
        </label>
        <input
          id="registrationNumber"
          name="registrationNumber"
          defaultValue={submission?.registrationNumber ?? ""}
          placeholder="e.g., Companies House number"
          className="w-full border border-slate-200 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-accent-500 focus:border-accent-500 transition-shadow"
        />
      </div>
      <div>
        <label htmlFor="documentUrls" className="block text-sm font-medium text-slate-700 mb-1">
          Document URL(s)
        </label>
        <textarea
          id="documentUrls"
          name="documentUrls"
          rows={2}
          defaultValue={submission?.documentUrls ?? ""}
          placeholder="Links to verification documents (one per line)"
          className="w-full border border-slate-200 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-accent-500 focus:border-accent-500 transition-shadow"
        />
        <p className="text-xs text-slate-500 mt-1">
          Upload documents to a file host and paste the URLs here.
        </p>
      </div>
      <button type="submit" className="btn-primary">
        Submit for review
      </button>
    </form>
  );
}
