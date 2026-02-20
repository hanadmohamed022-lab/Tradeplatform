"use client";

import { useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { saveSupplierProfile } from "@/app/actions/supplier-profile";
import type { SupplierProfile } from "@prisma/client";

const PROFILE_FIELDS = [
  "companyName",
  "description",
  "location",
  "industriesServed",
  "defaultMoq",
  "defaultLeadTime",
  "certifications",
  "website",
  "contactPhone",
] as const;

function calcCompleteness(data: Record<string, string>): number {
  const filled = PROFILE_FIELDS.filter((k) => data[k]?.trim()).length;
  return Math.round((filled / PROFILE_FIELDS.length) * 100);
}

export function SupplierProfileForm({
  profile,
}: {
  profile: SupplierProfile | null;
}) {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [formData, setFormData] = useState<Record<string, string>>({
    companyName: profile?.companyName ?? "",
    description: profile?.description ?? "",
    location: profile?.location ?? "",
    industriesServed: profile?.industriesServed ?? "",
    defaultMoq: profile?.defaultMoq ?? "",
    defaultLeadTime: profile?.defaultLeadTime ?? "",
    certifications: profile?.certifications ?? "",
    website: profile?.website ?? "",
    contactPhone: profile?.contactPhone ?? "",
  });

  const completeness = calcCompleteness(formData);

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    },
    []
  );

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    const fd = new FormData(e.currentTarget);
    const result = await saveSupplierProfile(fd);
    if (result?.error) {
      setError(result.error);
      return;
    }
    router.refresh();
  }

  const inputClass =
    "w-full border border-slate-200 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-accent-500 focus:border-accent-500 transition-shadow";
  const labelClass = "block text-sm font-medium text-slate-700 mb-1";

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr,320px]">
      <form onSubmit={handleSubmit} className="card p-6 space-y-4">
        {error && (
          <div className="bg-red-50 text-red-700 px-4 py-3 rounded-xl text-sm">
            {error}
          </div>
        )}
        <div>
          <label htmlFor="companyName" className={labelClass}>
            Company name *
          </label>
          <input
            id="companyName"
            name="companyName"
            value={formData.companyName}
            onChange={handleChange}
            required
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="description" className={labelClass}>
            Description
          </label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows={3}
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="location" className={labelClass}>
            Location
          </label>
          <input
            id="location"
            name="location"
            value={formData.location}
            onChange={handleChange}
            className={inputClass}
            placeholder="City, Country"
          />
        </div>
        <div>
          <label htmlFor="industriesServed" className={labelClass}>
            Industries served
          </label>
          <input
            id="industriesServed"
            name="industriesServed"
            value={formData.industriesServed}
            onChange={handleChange}
            className={inputClass}
            placeholder="e.g., Manufacturing, Retail, Food & Beverage"
          />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="defaultMoq" className={labelClass}>
              Default MOQ
            </label>
            <input
              id="defaultMoq"
              name="defaultMoq"
              value={formData.defaultMoq}
              onChange={handleChange}
              className={inputClass}
              placeholder="e.g., 10 units"
            />
          </div>
          <div>
            <label htmlFor="defaultLeadTime" className={labelClass}>
              Default lead time
            </label>
            <input
              id="defaultLeadTime"
              name="defaultLeadTime"
              value={formData.defaultLeadTime}
              onChange={handleChange}
              className={inputClass}
              placeholder="e.g., 2-4 weeks"
            />
          </div>
        </div>
        <div>
          <label htmlFor="certifications" className={labelClass}>
            Certifications
          </label>
          <input
            id="certifications"
            name="certifications"
            value={formData.certifications}
            onChange={handleChange}
            className={inputClass}
            placeholder="e.g., ISO 9001, BRC"
          />
        </div>
        <div>
          <label htmlFor="website" className={labelClass}>
            Website
          </label>
          <input
            id="website"
            name="website"
            type="url"
            value={formData.website}
            onChange={handleChange}
            className={inputClass}
            placeholder="https://..."
          />
        </div>
        <div>
          <label htmlFor="contactPhone" className={labelClass}>
            Contact phone
          </label>
          <input
            id="contactPhone"
            name="contactPhone"
            type="tel"
            value={formData.contactPhone}
            onChange={handleChange}
            className={inputClass}
          />
        </div>
        <button type="submit" className="btn-primary">
          {profile ? "Update profile" : "Create profile"}
        </button>
      </form>

      <div className="lg:sticky lg:top-6">
        <div className="card p-5">
          <h3 className="font-semibold text-slate-900 mb-4">Profile preview</h3>
          <div className="mb-4">
            <div className="flex justify-between text-sm text-slate-600 mb-1">
              <span>Completeness</span>
              <span>{completeness}%</span>
            </div>
            <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
              <div
                className="h-full bg-accent-500 rounded-full transition-all duration-300"
                style={{ width: `${completeness}%` }}
              />
            </div>
          </div>
          <div className="space-y-2 text-sm">
            <p className="font-medium text-slate-900">
              {formData.companyName || "Your company name"}
            </p>
            {formData.location && (
              <p className="text-slate-600">{formData.location}</p>
            )}
            {formData.description && (
              <p className="text-slate-600 line-clamp-3">{formData.description}</p>
            )}
            {formData.industriesServed && (
              <p className="text-slate-500">
                Industries: {formData.industriesServed}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
