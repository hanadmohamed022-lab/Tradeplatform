"use client";

import { useState, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { resetPassword } from "@/app/actions/auth";

function ResetPasswordForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams.get("token");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    const form = e.currentTarget;
    const formData = new FormData(form);
    formData.set("token", token || "");
    const result = await resetPassword(formData);
    if (result?.error) {
      setError(result.error);
      setLoading(false);
    } else {
      router.push("/dashboard");
      router.refresh();
    }
  }

  if (!token) {
    return (
      <div className="space-y-4">
        <div className="bg-red-50 text-red-700 px-4 py-3 rounded-xl text-sm">
          Invalid or missing reset link. Request a new one from the forgot password page.
        </div>
        <Link
          href="/forgot-password"
          className="block text-center text-accent-600 font-medium hover:underline"
        >
          Request new link
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && (
        <div className="bg-red-50 text-red-700 px-4 py-3 rounded-xl text-sm">
          {error}
        </div>
      )}
      <input type="hidden" name="token" value={token} />
      <div>
        <label
          htmlFor="password"
          className="block text-sm font-medium text-slate-700 mb-1"
        >
          New password (min 8 chars, include a letter and number)
        </label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="new-password"
          required
          minLength={8}
          className="w-full border border-slate-200 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-accent-500 focus:border-accent-500 transition-shadow"
        />
      </div>
      <button
        type="submit"
        disabled={loading}
        className="w-full btn-primary py-3 flex items-center justify-center gap-2 disabled:opacity-70"
      >
        {loading ? (
          <span className="size-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
        ) : null}
        {loading ? "Resetting…" : "Reset password"}
      </button>
    </form>
  );
}

export default function ResetPasswordPage() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="flex flex-col items-center justify-center py-12"
    >
      <div className="w-full max-w-sm">
        <h1 className="font-display text-2xl font-bold text-slate-900 mb-2">
          Set new password
        </h1>
        <p className="text-slate-600 mb-6">
          Enter your new password below.
        </p>
        <Suspense fallback={<div className="text-slate-500">Loading…</div>}>
          <ResetPasswordForm />
        </Suspense>
        <p className="mt-6 text-center text-slate-600 text-sm">
          <Link href="/login" className="text-accent-600 font-medium hover:underline">
            ← Back to log in
          </Link>
        </p>
      </div>
    </motion.div>
  );
}
