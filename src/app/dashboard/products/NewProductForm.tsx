"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createProduct } from "@/app/actions/products";

export function NewProductForm() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    const formData = new FormData(e.currentTarget);
    const result = await createProduct(formData);
    if (result?.error) {
      setError(result.error);
      return;
    }
    e.currentTarget.reset();
    router.refresh();
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="card p-5 mb-6 space-y-4"
    >
      <h2 className="font-semibold text-slate-800">Add product</h2>
      {error && (
        <div className="bg-red-50 text-red-700 px-4 py-3 rounded-xl text-sm">
          {error}
        </div>
      )}
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="sm:col-span-2">
          <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-1">
            Name *
          </label>
          <input
            id="name"
            name="name"
            required
            className="w-full border border-slate-200 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-accent-500 focus:border-accent-500 transition-shadow"
          />
        </div>
        <div>
          <label htmlFor="category" className="block text-sm font-medium text-slate-700 mb-1">
            Category
          </label>
          <input
            id="category"
            name="category"
            className="w-full border border-slate-200 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-accent-500 focus:border-accent-500 transition-shadow"
          />
        </div>
      </div>
      <div>
        <label htmlFor="description" className="block text-sm font-medium text-slate-700 mb-1">
          Description
        </label>
        <textarea
          id="description"
          name="description"
          rows={2}
          className="w-full border border-slate-200 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-accent-500 focus:border-accent-500 transition-shadow"
        />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="minimumOrderQty" className="block text-sm font-medium text-slate-700 mb-1">
            Minimum Order Quantity (MOQ)
          </label>
          <input
            id="minimumOrderQty"
            name="minimumOrderQty"
            type="number"
            min="1"
            className="w-full border border-slate-200 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-accent-500 focus:border-accent-500 transition-shadow"
          />
        </div>
        <div>
          <label htmlFor="unit" className="block text-sm font-medium text-slate-700 mb-1">
            Unit (e.g., pieces, kg, boxes)
          </label>
          <input
            id="unit"
            name="unit"
            type="text"
            placeholder="pieces"
            className="w-full border border-slate-200 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-accent-500 focus:border-accent-500 transition-shadow"
          />
        </div>
        <div>
          <label htmlFor="price" className="block text-sm font-medium text-slate-700 mb-1">
            Price (e.g., £50-100 or Contact for pricing)
          </label>
          <input
            id="price"
            name="price"
            type="text"
            placeholder="Contact for pricing"
            className="w-full border border-slate-200 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-accent-500 focus:border-accent-500 transition-shadow"
          />
        </div>
        <div>
          <label htmlFor="leadTime" className="block text-sm font-medium text-slate-700 mb-1">
            Lead Time (e.g., 2-4 weeks)
          </label>
          <input
            id="leadTime"
            name="leadTime"
            type="text"
            placeholder="2-4 weeks"
            className="w-full border border-slate-200 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-accent-500 focus:border-accent-500 transition-shadow"
          />
        </div>
        <div>
          <label htmlFor="stockStatus" className="block text-sm font-medium text-slate-700 mb-1">
            Stock Status
          </label>
          <select
            id="stockStatus"
            name="stockStatus"
            className="w-full border border-slate-200 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-accent-500 focus:border-accent-500 transition-shadow"
          >
            <option value="">Select status</option>
            <option value="In Stock">In Stock</option>
            <option value="Made to Order">Made to Order</option>
            <option value="Limited Stock">Limited Stock</option>
            <option value="Out of Stock">Out of Stock</option>
          </select>
        </div>
        <div>
          <label htmlFor="shippingTerms" className="block text-sm font-medium text-slate-700 mb-1">
            Shipping Terms (e.g., FOB, CIF, EXW)
          </label>
          <input
            id="shippingTerms"
            name="shippingTerms"
            type="text"
            placeholder="FOB, CIF"
            className="w-full border border-slate-200 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-accent-500 focus:border-accent-500 transition-shadow"
          />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="paymentTerms" className="block text-sm font-medium text-slate-700 mb-1">
            Payment Terms (e.g., T/T, L/C, 30% advance)
          </label>
          <textarea
            id="paymentTerms"
            name="paymentTerms"
            rows={2}
            placeholder="T/T, L/C, 30% advance"
            className="w-full border border-slate-200 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-accent-500 focus:border-accent-500 transition-shadow"
          />
        </div>
      </div>
      <button type="submit" className="btn-primary text-sm">
        Add product
      </button>
    </form>
  );
}
