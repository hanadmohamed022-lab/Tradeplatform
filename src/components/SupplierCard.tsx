"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { MapPin, Package, ChevronRight, BadgeCheck, Clock } from "lucide-react";

interface SupplierCardProps {
  id: string;
  companyName: string;
  location: string | null;
  description: string | null;
  productCount: number;
  verified: boolean;
  responseTime?: string;
}

export function SupplierCard({ 
  id, 
  companyName, 
  location, 
  description, 
  productCount,
  verified,
  responseTime = "2-4 hours"
}: SupplierCardProps) {
  return (
    <motion.li
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
    >
      <Link
        href={`/suppliers/${id}`}
        className="card-premium flex flex-col gap-5 p-6 block group"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-4 flex-1 min-w-0">
            {/* Logo placeholder */}
            <div className="size-16 rounded-xl bg-gradient-to-br from-emerald-100 to-emerald-200 flex items-center justify-center shrink-0">
              <span className="text-2xl font-bold text-emerald-700">
                {companyName.charAt(0).toUpperCase()}
              </span>
            </div>
            
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap mb-2">
                <h2 className="font-bold text-lg text-primary-navy group-hover:text-emerald-600 transition-colors">
                  {companyName}
                </h2>
                {verified && (
                  <span className="badge-verified">
                    <BadgeCheck className="size-3" strokeWidth={2.5} />
                    Verified
                  </span>
                )}
              </div>
              
              {location && (
                <p className="flex items-center gap-1.5 text-sm text-slate-600 mb-2">
                  <MapPin className="size-4 shrink-0" strokeWidth={1.5} />
                  {location}
                </p>
              )}
              
              {responseTime && (
                <div className="inline-flex items-center gap-1.5 text-xs text-slate-500 bg-slate-50 px-2 py-1 rounded-lg">
                  <Clock className="size-3" strokeWidth={1.5} />
                  Avg. response: {responseTime}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Description */}
        {description && (
          <p className="text-slate-600 text-sm leading-relaxed line-clamp-2">
            {description}
          </p>
        )}

        {/* Footer */}
        <div className="flex items-center justify-between pt-4 border-t border-slate-100">
          <div className="flex items-center gap-1.5 text-sm text-slate-600">
            <Package className="size-4" strokeWidth={1.5} />
            <span className="font-medium">{productCount} products</span>
          </div>
          <span className="inline-flex items-center gap-1 text-emerald-600 font-semibold text-sm group-hover:gap-2 transition-all">
            View Profile
            <ChevronRight className="size-4" strokeWidth={2} />
          </span>
        </div>
      </Link>
    </motion.li>
  );
}
