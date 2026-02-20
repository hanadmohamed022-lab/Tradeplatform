"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createProduct, updateProduct } from "@/app/actions/products";
import type { Product } from "@prisma/client";

const inputClass =
  "w-full border border-slate-200 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-accent-500 focus:border-accent-500 transition-shadow";
const labelClass = "block text-sm font-medium text-slate-700 mb-1";

export function ProductForm({ product }: { product?: Product }) {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const isEdit = !!product;

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    const formData = new FormData(e.currentTarget);
    const result = isEdit
      ? await updateProduct(product.id, formData)
      : await createProduct(formData);
    if (result?.error) {
      setError(result.error);
      return;
    }
    if (!isEdit) e.currentTarget.reset();
    router.push("/dashboard/products");
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} className="card p-6 space-y-4">
      {error && (
        <div className="bg-red-50 text-red-700 px-4 py-3 rounded-xl text-sm">
          {error}
        </div>
      )}
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="sm:col-span-2">
          <label htmlFor="name" className={labelClass}>
            Name *
          </label>
          <input
            id="name"
            name="name"
            defaultValue={product?.name}
            required
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="category" className={labelClass}>
            Category
          </label>
          <input
            id="category"
            name="category"
            defaultValue={product?.category ?? ""}
            className={inputClass}
          />
        </div>
      </div>
      <div>
        <label htmlFor="description" className={labelClass}>
          Description
        </label>
        <textarea
          id="description"
          name="description"
          rows={2}
          defaultValue={product?.description ?? ""}
          className={inputClass}
        />
      </div>
      <div>
        <label htmlFor="pricingType" className={labelClass}>
          Pricing type
        </label>
        <select
          id="pricingType"
          name="pricingType"
          className={inputClass}
          defaultValue={product?.pricingType ?? ""}
        >
          <option value="">Select</option>
          <option value="REQUEST_QUOTE">Request Quote</option>
          <option value="FIXED_PRICE">Fixed Price</option>
          <option value="PRICE_RANGE">Price Range</option>
        </select>
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label htmlFor="price" className={labelClass}>
            Price (e.g., £50-100 or Contact for pricing)
          </label>
          <input
            id="price"
            name="price"
            type="text"
            defaultValue={product?.price ?? ""}
            placeholder="Contact for pricing"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="priceMin" className={labelClass}>
            Price min
          </label>
          <input
            id="priceMin"
            name="priceMin"
            type="text"
            defaultValue={product?.priceMin ?? ""}
            placeholder="£50"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="priceMax" className={labelClass}>
            Price max
          </label>
          <input
            id="priceMax"
            name="priceMax"
            type="text"
            defaultValue={product?.priceMax ?? ""}
            placeholder="£100"
            className={inputClass}
          />
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="minimumOrderQty" className={labelClass}>
            Minimum Order Quantity (MOQ)
          </label>
          <input
            id="minimumOrderQty"
            name="minimumOrderQty"
            type="number"
            min="1"
            defaultValue={product?.minimumOrderQty ?? ""}
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="unit" className={labelClass}>
            Unit
          </label>
          <input
            id="unit"
            name="unit"
            type="text"
            defaultValue={product?.unit ?? ""}
            placeholder="pieces"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="leadTime" className={labelClass}>
            Lead Time
          </label>
          <input
            id="leadTime"
            name="leadTime"
            type="text"
            defaultValue={product?.leadTime ?? ""}
            placeholder="2-4 weeks"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="stockStatus" className={labelClass}>
            Stock Status
          </label>
          <select
            id="stockStatus"
            name="stockStatus"
            defaultValue={product?.stockStatus ?? ""}
            className={inputClass}
          >
            <option value="">Select</option>
            <option value="In Stock">In Stock</option>
            <option value="Made to Order">Made to Order</option>
            <option value="Limited Stock">Limited Stock</option>
            <option value="Out of Stock">Out of Stock</option>
          </select>
        </div>
        <div>
          <label htmlFor="shippingTerms" className={labelClass}>
            Shipping Terms
          </label>
          <input
            id="shippingTerms"
            name="shippingTerms"
            type="text"
            defaultValue={product?.shippingTerms ?? ""}
            placeholder="FOB, CIF"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="status" className={labelClass}>
            Status
          </label>
          <select id="status" name="status" defaultValue={product?.status ?? "ACTIVE"} className={inputClass}>
            <option value="DRAFT">Draft</option>
            <option value="ACTIVE">Active</option>
            <option value="PAUSED">Paused</option>
            <option value="ARCHIVED">Archived</option>
          </select>
        </div>
      </div>
      <div>
        <label htmlFor="paymentTerms" className={labelClass}>
          Payment Terms
        </label>
        <textarea
          id="paymentTerms"
          name="paymentTerms"
          rows={2}
          defaultValue={product?.paymentTerms ?? ""}
          placeholder="T/T, L/C, 30% advance"
          className={inputClass}
        />
      </div>
      <div>
        <label htmlFor="tags" className={labelClass}>
          Tags (comma-separated)
        </label>
        <input
          id="tags"
          name="tags"
          type="text"
          defaultValue={product?.tags ?? ""}
          placeholder="wholesale, bulk, organic"
          className={inputClass}
        />
      </div>
      <div>
        <label htmlFor="imageUrl" className={labelClass}>
          Image URL
        </label>
        <input
          id="imageUrl"
          name="imageUrl"
          type="url"
          defaultValue={product?.imageUrl ?? ""}
          placeholder="https://..."
          className={inputClass}
        />
      </div>
      <div>
        <label htmlFor="specifications" className={labelClass}>
          Specifications
        </label>
        <textarea
          id="specifications"
          name="specifications"
          rows={3}
          defaultValue={product?.specifications ?? ""}
          className={inputClass}
        />
      </div>
      <div>
        <label htmlFor="uses" className={labelClass}>
          Uses
        </label>
        <textarea
          id="uses"
          name="uses"
          rows={2}
          defaultValue={product?.uses ?? ""}
          className={inputClass}
        />
      </div>
      <button type="submit" className="btn-primary text-sm">
        {isEdit ? "Save changes" : "Create product"}
      </button>
    </form>
  );
}
