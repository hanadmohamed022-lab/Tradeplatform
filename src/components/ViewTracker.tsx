"use client";

import { useEffect } from "react";
import { trackProfileView, trackProductView } from "@/app/actions/analytics";

export function ProfileViewTracker({ supplierProfileId }: { supplierProfileId: string }) {
  useEffect(() => {
    trackProfileView(supplierProfileId);
  }, [supplierProfileId]);
  return null;
}

export function ProductViewTracker({
  supplierProfileId,
  productId,
}: {
  supplierProfileId: string;
  productId: string;
}) {
  useEffect(() => {
    trackProductView(supplierProfileId, productId);
  }, [supplierProfileId, productId]);
  return null;
}
