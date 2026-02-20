"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { requestPasswordReset } from "@/app/actions/auth";

export default function ForgotPasswordPage() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setSuccess(false);
    setLoading(true);
    const formData = new FormData(e.currentTarget);
    const result = await requestPasswordReset(formData);
    if (result?.error) {
      setError(result.error);
    } else {
      setSuccess(true);
    }
    setLoading(false);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="flex flex-col items-center justify-center py-12"
    >
      <div className="w-full max-w-sm">
        <h1 className="font-display text-2xl font-bold text-slate-900 mb-2">
          Forgot password
        </h1>
        <p className="text-slate-600 mb-6">
          Enter your email and we’ll send you a reset link.
        </p>

        {success ? (
          <div className="space-y-4">
            <div className="bg-accent-50 text-accent-800 px-4 py-3 rounded-xl text-sm">
              If an account exists, we’ve sent a password reset link to your email.
              Check your inbox and spam folder.
            </div>
            {process.env.NODE_ENV === "development" && (
              <p className="text-slate-500 text-sm">
                In development, the link is also logged to the terminal.
              </p>
            )}
            <Link
              href="/login"
              className="block text-center text-accent-600 font-medium hover:underline"
            >
              Back to log in
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="bg-red-50 text-red-700 px-4 py-3 rounded-xl text-sm">
                {error}
              </div>
            )}
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-slate-700 mb-1"
              >
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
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
              {loading ? "Sending…" : "Send reset link"}
            </button>
          </form>
        )}

        <p className="mt-6 text-center text-slate-600 text-sm">
          <Link href="/login" className="text-accent-600 font-medium hover:underline">
            ← Back to log in
          </Link>
        </p>
      </div>
    </motion.div>
  );
}
