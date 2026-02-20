"use client";

import { motion } from "framer-motion";
import { ProductCard } from "./ProductCard";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface Product {
  id: string;
  name: string;
  category: string | null;
  description: string | null;
  price?: string | null;
  minimumOrderQty?: number | null;
  unit?: string | null;
  imageUrl?: string | null;
  supplier: {
    id: string;
    companyName: string;
    verified: boolean;
  };
}

interface FeaturedProductsProps {
  products: Product[];
}

export function FeaturedProducts({ products }: FeaturedProductsProps) {
  if (products.length === 0) return null;

  return (
    <section className="section-spacing bg-gradient-to-b from-white to-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-12">
          <div>
            <h2 className="font-display text-4xl font-bold text-primary-navy mb-3">
              Featured Products
            </h2>
            <p className="text-lg text-slate-600">
              Discover products from verified suppliers
            </p>
          </div>
          <Link
            href="/products"
            className="hidden sm:flex items-center gap-2 text-emerald-600 font-semibold hover:gap-3 transition-all"
          >
            View All
            <ArrowRight className="size-5" strokeWidth={2} />
          </Link>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((p) => (
            <ProductCard
              key={p.id}
              id={p.id}
              name={p.name}
              category={p.category}
              description={p.description}
              supplierName={p.supplier.companyName}
              supplierId={p.supplier.id}
              verified={p.supplier.verified}
              price={p.price}
              minimumOrderQty={p.minimumOrderQty}
              unit={p.unit}
              imageUrl={p.imageUrl}
            />
          ))}
        </div>

        <div className="mt-8 text-center sm:hidden">
          <Link
            href="/products"
            className="btn-secondary inline-flex items-center gap-2"
          >
            View All Products
            <ArrowRight className="size-5" strokeWidth={2} />
          </Link>
        </div>
      </div>
    </section>
  );
}
