"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function CTASection() {
  return (
    <section className="section-spacing bg-gradient-to-br from-emerald-50 to-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="font-display text-4xl sm:text-5xl font-bold text-primary-navy mb-4">
          Ready to Grow Your Business?
        </h2>
        <p className="text-lg text-slate-600 mb-8 max-w-2xl mx-auto">
          Join thousands of businesses already trading on SuuqExchange. Get started in minutes.
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <Link href="/register" className="btn-primary inline-flex items-center gap-2 group">
            Start Trading Now
            <ArrowRight className="size-5 group-hover:translate-x-1 transition-transform duration-300" />
          </Link>
          <Link href="/suppliers" className="btn-secondary">
            Browse Marketplace
          </Link>
        </div>
      </div>
    </section>
  );
}
