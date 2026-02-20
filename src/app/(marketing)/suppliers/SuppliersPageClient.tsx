"use client";

import { useState, useMemo } from "react";
import { SupplierCard } from "@/components/SupplierCard";
import { EmptyState } from "@/components/EmptyState";
import { Building2, Search, Filter, X } from "lucide-react";

interface Supplier {
  id: string;
  companyName: string;
  location: string | null;
  description: string | null;
  verified: boolean;
  _count: { products: number };
}

interface SuppliersPageClientProps {
  suppliers: Supplier[];
}

export function SuppliersPageClient({ suppliers: initialSuppliers }: SuppliersPageClientProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedIndustry, setSelectedIndustry] = useState<string | null>(null);
  const [showVerifiedOnly, setShowVerifiedOnly] = useState(false);
  const [sortBy, setSortBy] = useState<"newest" | "products" | "name">("newest");

  // Extract unique industries from locations (simplified - in real app would have industry field)
  const industries = useMemo(() => {
    const locations = initialSuppliers
      .map((s) => s.location)
      .filter((l): l is string => l !== null);
    return Array.from(new Set(locations)).slice(0, 8);
  }, [initialSuppliers]);

  const filteredAndSorted = useMemo(() => {
    let filtered = initialSuppliers.filter((supplier) => {
      // Search filter
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        const matchesName = supplier.companyName.toLowerCase().includes(query);
        const matchesLocation = supplier.location?.toLowerCase().includes(query) ?? false;
        const matchesDescription = supplier.description?.toLowerCase().includes(query) ?? false;
        if (!matchesName && !matchesLocation && !matchesDescription) return false;
      }

      // Industry filter
      if (selectedIndustry && supplier.location !== selectedIndustry) return false;

      // Verified filter
      if (showVerifiedOnly && !supplier.verified) return false;

      return true;
    });

    // Sort
    filtered.sort((a, b) => {
      switch (sortBy) {
        case "newest":
          return 0; // Already sorted by newest from server
        case "products":
          return b._count.products - a._count.products;
        case "name":
          return a.companyName.localeCompare(b.companyName);
        default:
          return 0;
      }
    });

    return filtered;
  }, [initialSuppliers, searchQuery, selectedIndustry, showVerifiedOnly, sortBy]);

  const hasActiveFilters = searchQuery || selectedIndustry || showVerifiedOnly;

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="font-display text-4xl font-bold text-primary-navy mb-3">
          Suppliers
        </h1>
        <p className="text-lg text-slate-600">
          Browse verified B2B suppliers and find your perfect partner
        </p>
      </div>

      {/* Search and Filters */}
      <div className="mb-8 space-y-4">
        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 size-5 text-slate-400" />
          <input
            type="text"
            placeholder="Search suppliers by name, location, or description..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3 rounded-xl border-2 border-slate-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all"
          />
        </div>

        {/* Filter Chips and Sort */}
        <div className="flex flex-wrap items-center gap-3">
          {/* Industry Filter Chips */}
          {industries.map((industry) => (
            <button
              key={industry}
              onClick={() =>
                setSelectedIndustry(selectedIndustry === industry ? null : industry)
              }
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
                selectedIndustry === industry
                  ? "bg-emerald-600 text-white shadow-lg"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
              style={selectedIndustry === industry ? {
                boxShadow: "0 10px 15px -3px rgba(5, 150, 105, 0.15), 0 4px 6px -4px rgba(5, 150, 105, 0.15)"
              } : undefined}
            >
              {industry}
            </button>
          ))}

          {/* Verified Only Toggle */}
          <button
            onClick={() => setShowVerifiedOnly(!showVerifiedOnly)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all flex items-center gap-2 ${
              showVerifiedOnly
                ? "bg-emerald-600 text-white shadow-lg"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`}
            style={showVerifiedOnly ? {
              boxShadow: "0 10px 15px -3px rgba(5, 150, 105, 0.15), 0 4px 6px -4px rgba(5, 150, 105, 0.15)"
            } : undefined}
          >
            <Filter className="size-4" />
            Verified Only
          </button>

          {/* Clear Filters */}
          {hasActiveFilters && (
            <button
              onClick={() => {
                setSearchQuery("");
                setSelectedIndustry(null);
                setShowVerifiedOnly(false);
              }}
              className="px-4 py-1.5 rounded-full text-sm font-medium bg-slate-100 text-slate-700 hover:bg-slate-200 transition-all flex items-center gap-2"
            >
              <X className="size-4" />
              Clear
            </button>
          )}

          {/* Sort Dropdown */}
          <div className="ml-auto">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
              className="px-4 py-1.5 rounded-xl border-2 border-slate-200 bg-white text-slate-700 font-medium focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all"
            >
              <option value="newest">Newest First</option>
              <option value="products">Most Products</option>
              <option value="name">Name A-Z</option>
            </select>
          </div>
        </div>
      </div>

      {/* Results */}
      {filteredAndSorted.length === 0 ? (
        <EmptyState
          icon={Building2}
          title="No suppliers found"
          description={
            hasActiveFilters
              ? "Try adjusting your filters to see more results"
              : "Check back soon. We're onboarding trusted suppliers to the marketplace."
          }
        />
      ) : (
        <>
          <p className="text-slate-600 mb-6">
            Showing <span className="font-semibold text-primary-navy">{filteredAndSorted.length}</span>{" "}
            {filteredAndSorted.length === 1 ? "supplier" : "suppliers"}
          </p>
          <ul className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredAndSorted.map((s) => (
              <SupplierCard
                key={s.id}
                id={s.id}
                companyName={s.companyName}
                location={s.location}
                description={s.description}
                productCount={s._count.products}
                verified={s.verified}
              />
            ))}
          </ul>
        </>
      )}
    </div>
  );
}
