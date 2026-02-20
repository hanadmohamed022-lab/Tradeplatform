import { requireSupplier } from "@/lib/supplier";
import { prisma } from "@/lib/db";
import { VerificationForm } from "./VerificationForm";
import { BadgeCheck, Shield, Star } from "lucide-react";

export default async function VerificationPage() {
  const { profile } = await requireSupplier();
  if (!profile) return null;

  const submission = await prisma.supplierVerificationSubmission.findUnique({
    where: { supplierProfileId: profile.id },
  });

  return (
    <div className="max-w-2xl">
      <h1 className="font-display text-2xl font-bold text-slate-900 mb-2">
        Verification
      </h1>
      <p className="text-slate-600 mb-8">
        Get verified to build trust with buyers and increase visibility.
      </p>

      <div className="space-y-8">
        <div className="card p-6">
          <h2 className="font-semibold text-slate-900 mb-2">Current status</h2>
          <div className="flex items-center gap-3">
            <span
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium ${
                profile.verified
                  ? "bg-accent-100 text-accent-700"
                  : submission?.status === "PENDING"
                    ? "bg-amber-100 text-amber-700"
                    : "bg-slate-100 text-slate-600"
              }`}
            >
              {profile.verified ? (
                <>
                  <BadgeCheck className="size-4" strokeWidth={2} />
                  Verified
                </>
              ) : submission?.status === "PENDING" ? (
                <>
                  <Shield className="size-4" strokeWidth={2} />
                  Pending review
                </>
              ) : (
                "Unverified"
              )}
            </span>
            {submission?.submittedAt && !profile.verified && (
              <span className="text-sm text-slate-500">
                Submitted {submission.submittedAt.toLocaleDateString()}
              </span>
            )}
          </div>
        </div>

        <div className="card p-6">
          <h2 className="font-semibold text-slate-900 mb-4 flex items-center gap-2">
            <Star className="size-5 text-amber-500" strokeWidth={1.5} />
            Benefits of verification
          </h2>
          <ul className="space-y-2 text-slate-600">
            <li>• Verified badge on your profile and products</li>
            <li>• Higher visibility in search results</li>
            <li>• Increased buyer trust and conversion</li>
            <li>• Access to premium features (coming soon)</li>
          </ul>
        </div>

        {!profile.verified && (
          <VerificationForm submission={submission} />
        )}
      </div>
    </div>
  );
}
