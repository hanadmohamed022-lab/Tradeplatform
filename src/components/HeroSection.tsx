"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Building2, Package, Users } from "lucide-react";

export function HeroSection() {
  return (
    <section className="section-spacing relative overflow-hidden">
      {/* Radial gradient glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(5,150,105,0.15),transparent_70%)] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left side - Content */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="relative z-10"
          >
            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-primary-navy mb-6 leading-tight tracking-tight">
              Connect with{" "}
              <span className="bg-gradient-to-r from-emerald-600 to-emerald-500 bg-clip-text text-transparent">
                Verified
              </span>{" "}
              B2B Suppliers
            </h1>
            <p className="text-lg sm:text-xl text-slate-600 mb-8 leading-relaxed max-w-xl">
              Trade with confidence. Discover verified suppliers, list your products, and build lasting business relationships.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/register" className="btn-primary inline-flex items-center gap-2 group">
                Get Started
                <ArrowRight className="size-5 group-hover:translate-x-1 transition-transform duration-300" />
              </Link>
              <Link href="/suppliers" className="btn-secondary">
                Browse Suppliers
              </Link>
            </div>
          </motion.div>

          {/* Right side - Floating cards */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
            className="relative h-[500px] lg:h-[600px]"
          >
            {/* Card 1 - Suppliers */}
            <motion.div
              initial={{ y: 0 }}
              animate={{ y: [-10, 10, -10] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-0 left-0 w-64 card-premium p-6 z-20"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="rounded-xl bg-emerald-100 p-3">
                  <Building2 className="size-6 text-emerald-600" strokeWidth={1.5} />
                </div>
                <div>
                  <p className="font-bold text-primary-navy">500+</p>
                  <p className="text-sm text-slate-500">Verified Suppliers</p>
                </div>
              </div>
              <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-emerald-500 to-emerald-600 w-3/4" />
              </div>
            </motion.div>

            {/* Card 2 - Products */}
            <motion.div
              initial={{ y: 0 }}
              animate={{ y: [10, -10, 10] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              className="absolute top-32 right-0 w-64 card-premium p-6 z-10"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="rounded-xl bg-emerald-100 p-3">
                  <Package className="size-6 text-emerald-600" strokeWidth={1.5} />
                </div>
                <div>
                  <p className="font-bold text-primary-navy">10K+</p>
                  <p className="text-sm text-slate-500">Products Listed</p>
                </div>
              </div>
              <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-emerald-500 to-emerald-600 w-4/5" />
              </div>
            </motion.div>

            {/* Card 3 - Active Users */}
            <motion.div
              initial={{ y: 0 }}
              animate={{ y: [-8, 8, -8] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute bottom-20 left-1/2 -translate-x-1/2 w-72 card-premium p-6 z-30"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="rounded-xl bg-emerald-100 p-3">
                  <Users className="size-6 text-emerald-600" strokeWidth={1.5} />
                </div>
                <div>
                  <p className="font-bold text-primary-navy">2,500+</p>
                  <p className="text-sm text-slate-500">Active Buyers</p>
                </div>
              </div>
              <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-emerald-500 to-emerald-600 w-full" />
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
