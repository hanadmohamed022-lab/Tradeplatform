"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  deleteProduct,
  bulkUpdateProductStatus,
} from "@/app/actions/products";
import type { Product } from "@prisma/client";
import type { ProductStatus } from "@prisma/client";
import { LayoutGrid, List, Pencil, Trash2 } from "lucide-react";

const STATUS_LABELS: Record<ProductStatus, string> = {
  DRAFT: "Draft",
  ACTIVE: "Active",
  PAUSED: "Paused",
  ARCHIVED: "Archived",
};

const STATUS_CLASSES: Record<ProductStatus, string> = {
  DRAFT: "bg-slate-100 text-slate-700",
  ACTIVE: "bg-accent-100 text-accent-700",
  PAUSED: "bg-amber-100 text-amber-700",
  ARCHIVED: "bg-slate-200 text-slate-600",
};

export function ProductList({ products }: { products: Product[] }) {
  const router = useRouter();
  const [view, setView] = useState<"grid" | "table">("table");
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [statusFilter, setStatusFilter] = useState("");

  const filtered = products.filter((p) => {
    if (search) {
      const q = search.toLowerCase();
      if (
        !p.name.toLowerCase().includes(q) &&
        !(p.description?.toLowerCase().includes(q)) &&
        !(p.category?.toLowerCase().includes(q))
      )
        return false;
    }
    if (category && p.category !== category) return false;
    if (statusFilter && p.status !== statusFilter) return false;
    return true;
  });

  const categories = [...new Set(products.map((p) => p.category).filter(Boolean))] as string[];

  const FilterBar = () => (
    <div className="flex flex-wrap gap-3 mb-4">
      <input
        type="search"
        placeholder="Search..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="border border-slate-200 rounded-xl px-4 py-2 text-sm w-40 focus:ring-2 focus:ring-accent-500 focus:border-accent-500"
      />
      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        className="border border-slate-200 rounded-xl px-4 py-2 text-sm focus:ring-2 focus:ring-accent-500 focus:border-accent-500"
      >
        <option value="">All categories</option>
        {categories.map((c) => (
          <option key={c} value={c}>
            {c}
          </option>
        ))}
      </select>
      <select
        value={statusFilter}
        onChange={(e) => setStatusFilter(e.target.value)}
        className="border border-slate-200 rounded-xl px-4 py-2 text-sm focus:ring-2 focus:ring-accent-500 focus:border-accent-500"
      >
        <option value="">All statuses</option>
        <option value="DRAFT">Draft</option>
        <option value="ACTIVE">Active</option>
        <option value="PAUSED">Paused</option>
        <option value="ARCHIVED">Archived</option>
      </select>
    </div>
  );

  function toggleSelect(id: string) {
    setSelected((s) => {
      const next = new Set(s);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  function toggleAll() {
    if (selected.size === filtered.length) setSelected(new Set());
    else setSelected(new Set(filtered.map((p) => p.id)));
  }

  async function handleBulkStatus(newStatus: ProductStatus) {
    if (!selected.size) return;
    setLoading(true);
    await bulkUpdateProductStatus([...selected], newStatus);
    setSelected(new Set());
    setLoading(false);
    router.refresh();
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this product?")) return;
    await deleteProduct(id);
    router.refresh();
  }

  if (products.length === 0) {
    return (
      <div className="rounded-xl border-2 border-dashed border-slate-200 bg-slate-50/50 p-12 text-center text-slate-500">
        <p className="font-medium">No products yet</p>
        <p className="text-sm mt-1">Add your first product to get discovered by buyers.</p>
        <Link href="/dashboard/products/new" className="btn-primary inline-flex mt-4 text-sm">
          Add product
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <FilterBar />
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex rounded-xl border border-slate-200 overflow-hidden">
          <button
            type="button"
            onClick={() => setView("table")}
            className={`px-3 py-2 text-sm ${view === "table" ? "bg-accent-100 text-accent-700" : "text-slate-600 hover:bg-slate-50"}`}
          >
            <List className="size-4" strokeWidth={1.5} />
          </button>
          <button
            type="button"
            onClick={() => setView("grid")}
            className={`px-3 py-2 text-sm ${view === "grid" ? "bg-accent-100 text-accent-700" : "text-slate-600 hover:bg-slate-50"}`}
          >
            <LayoutGrid className="size-4" strokeWidth={1.5} />
          </button>
        </div>
        {selected.size > 0 && (
          <div className="flex items-center gap-2">
            <span className="text-sm text-slate-600">{selected.size} selected</span>
            <button
              type="button"
              onClick={() => handleBulkStatus("ACTIVE")}
              disabled={loading}
              className="text-sm font-medium text-accent-600 hover:underline disabled:opacity-50"
            >
              Activate
            </button>
            <button
              type="button"
              onClick={() => handleBulkStatus("PAUSED")}
              disabled={loading}
              className="text-sm font-medium text-amber-600 hover:underline disabled:opacity-50"
            >
              Pause
            </button>
            <button
              type="button"
              onClick={() => handleBulkStatus("ARCHIVED")}
              disabled={loading}
              className="text-sm font-medium text-slate-600 hover:underline disabled:opacity-50"
            >
              Archive
            </button>
          </div>
        )}
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-slate-50/50 p-8 text-center text-slate-500">
          No products match your filters.
        </div>
      ) : view === "table" ? (
        <div className="card overflow-hidden p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50/50">
                  <th className="text-left p-4 w-10">
                    <input
                      type="checkbox"
                      checked={selected.size === filtered.length && filtered.length > 0}
                      onChange={toggleAll}
                      className="rounded border-slate-300"
                    />
                  </th>
                  <th className="text-left p-4 font-medium text-slate-700">Product</th>
                  <th className="text-left p-4 font-medium text-slate-700">Category</th>
                  <th className="text-left p-4 font-medium text-slate-700">Status</th>
                  <th className="text-right p-4 font-medium text-slate-700">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((p) => (
                  <tr key={p.id} className="border-b border-slate-50 hover:bg-slate-50/50">
                    <td className="p-4">
                      <input
                        type="checkbox"
                        checked={selected.has(p.id)}
                        onChange={() => toggleSelect(p.id)}
                        className="rounded border-slate-300"
                      />
                    </td>
                    <td className="p-4">
                      <Link
                        href={`/dashboard/products/${p.id}/edit`}
                        className="font-medium text-slate-900 hover:text-accent-600"
                      >
                        {p.name}
                      </Link>
                    </td>
                    <td className="p-4 text-slate-600">{p.category ?? "—"}</td>
                    <td className="p-4">
                      <span
                        className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium ${STATUS_CLASSES[p.status]}`}
                      >
                        {STATUS_LABELS[p.status]}
                      </span>
                    </td>
                    <td className="p-4 text-right">
                      <Link
                        href={`/dashboard/products/${p.id}/edit`}
                        className="inline-flex p-2 text-slate-500 hover:text-accent-600"
                        title="Edit"
                      >
                        <Pencil className="size-4" strokeWidth={1.5} />
                      </Link>
                      <button
                        type="button"
                        onClick={() => handleDelete(p.id)}
                        className="inline-flex p-2 text-slate-500 hover:text-red-600"
                        title="Delete"
                      >
                        <Trash2 className="size-4" strokeWidth={1.5} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p) => (
            <div key={p.id} className="card p-4">
              <div className="flex items-start justify-between gap-2">
                <input
                  type="checkbox"
                  checked={selected.has(p.id)}
                  onChange={() => toggleSelect(p.id)}
                  className="rounded border-slate-300 mt-1"
                />
                <div className="flex-1 min-w-0">
                  <Link
                    href={`/dashboard/products/${p.id}/edit`}
                    className="font-medium text-slate-900 hover:text-accent-600 line-clamp-1"
                  >
                    {p.name}
                  </Link>
                  {p.category && (
                    <p className="text-sm text-slate-500 mt-0.5">{p.category}</p>
                  )}
                  <span
                    className={`inline-flex mt-2 px-2 py-0.5 rounded-full text-xs font-medium ${STATUS_CLASSES[p.status]}`}
                  >
                    {STATUS_LABELS[p.status]}
                  </span>
                </div>
                <div className="flex gap-1">
                  <Link
                    href={`/dashboard/products/${p.id}/edit`}
                    className="p-2 text-slate-500 hover:text-accent-600"
                  >
                    <Pencil className="size-4" strokeWidth={1.5} />
                  </Link>
                  <button
                    type="button"
                    onClick={() => handleDelete(p.id)}
                    className="p-2 text-slate-500 hover:text-red-600"
                  >
                    <Trash2 className="size-4" strokeWidth={1.5} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
