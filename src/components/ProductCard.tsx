"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronRight, BadgeCheck } from "lucide-react";

interface ProductCardProps {
  id: string;
  name: string;
  category: string | null;
  description: string | null;
  supplierName: string;
  supplierId: string;
  verified: boolean;
  price?: string | null;
  minimumOrderQty?: number | null;
  unit?: string | null;
  imageUrl?: string | null;
}

function formatMoq(minimumOrderQty: number | null | undefined, unit: string | null | undefined): string {
  if (minimumOrderQty == null) return "";
  const u = unit?.toLowerCase() ?? "units";
  if (u === "units" || u === "unit") return `${minimumOrderQty} unit${minimumOrderQty === 1 ? "" : "s"}`;
  return `${minimumOrderQty} ${unit ?? "units"}`;
}

export function ProductCard({
  id,
  name,
  category,
  description,
  supplierName,
  supplierId,
  verified,
  price,
  minimumOrderQty,
  unit,
  imageUrl,
}: ProductCardProps) {
  const moqText = formatMoq(minimumOrderQty ?? undefined, unit);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="card-premium overflow-hidden group"
    >
      <Link href={`/products/${id}`} className="block">
        {/* Image area with category badge overlay */}
        <div className="relative w-full h-52 bg-[#F8FAFC] overflow-hidden">
          {imageUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={imageUrl}
              alt=""
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-slate-100 to-slate-50">
              <span className="text-5xl font-bold text-slate-300">
                {name.charAt(0).toUpperCase()}
              </span>
            </div>
          )}
          {category && (
            <span className="absolute top-3 left-3 bg-slate-700 text-white text-xs font-medium px-2.5 py-1 rounded-full">
              {category}
            </span>
          )}
        </div>

        {/* Content */}
        <div className="p-5">
          <h3 className="font-bold text-lg text-primary-navy group-hover:text-emerald-600 transition-colors line-clamp-1 mb-2">
            {name}
          </h3>

          {description && (
            <p className="text-slate-600 text-sm leading-relaxed line-clamp-2 mb-4">
              {description}
            </p>
          )}

          <p className="text-sm text-slate-500 mb-4 flex items-center gap-1.5">
            by <span className="font-medium text-slate-700">{supplierName}</span>
            {verified && (
              <BadgeCheck className="size-4 text-emerald-600 shrink-0" strokeWidth={2} />
            )}
          </p>

          {(price || moqText) && (
            <div className="space-y-1 mb-4">
              {price && (
                <p className="font-bold text-primary-navy">
                  {/^(from\s|\$|€|£)/i.test(price.trim()) ? price : `From ${price}`}
                </p>
              )}
              {moqText && (
                <p className="text-slate-500 text-xs">
                  MOQ: {moqText}
                </p>
              )}
            </div>
          )}

          <div className="flex justify-end pt-2">
            <span className="inline-flex items-center gap-1 text-slate-600 font-medium text-sm border border-slate-200 rounded-xl px-4 py-2 group-hover:border-emerald-300 group-hover:text-emerald-600 group-hover:gap-2 transition-all duration-300">
              View
              <ChevronRight className="size-4" strokeWidth={2} />
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
