import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { SupplierProfileForm } from "./SupplierProfileForm";

export default async function SupplierProfilePage() {
  const session = await getSession();
  if (!session || session.role !== "SUPPLIER") redirect("/dashboard");

  const profile = await prisma.supplierProfile.findUnique({
    where: { userId: session.id },
  });

  return (
    <div className="max-w-4xl">
      <h1 className="font-display text-2xl font-bold text-slate-900 mb-2">Supplier profile</h1>
      <p className="text-slate-600 mb-8">
        {profile ? "Update your company profile." : "Create your company profile to appear in the marketplace."}
      </p>
      <SupplierProfileForm profile={profile} />
    </div>
  );
}
