import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { ApproveSupplierButton } from "./ApproveSupplierButton";

export default async function AdminPage() {
  const session = await getSession();
  if (!session || session.role !== "ADMIN") redirect("/dashboard");

  const unverified = await prisma.supplierProfile.findMany({
    where: { verified: false },
    include: { user: { select: { email: true, name: true } } },
    orderBy: { createdAt: "desc" },
  });

  const verified = await prisma.supplierProfile.findMany({
    where: { verified: true },
    include: { user: { select: { email: true, name: true } } },
    orderBy: { updatedAt: "desc" },
  });

  return (
    <div className="max-w-3xl">
      <h1 className="text-2xl font-bold text-slate-900 mb-2">Admin</h1>
      <p className="text-slate-600 mb-6">Approve or unverify supplier profiles.</p>

      <section className="mb-8">
        <h2 className="text-lg font-semibold text-slate-800 mb-3">Pending approval</h2>
        {unverified.length === 0 ? (
          <p className="text-slate-500 text-sm">No pending suppliers.</p>
        ) : (
          <ul className="space-y-3">
            {unverified.map((s) => (
              <li
                key={s.id}
                className="bg-white border border-slate-200 rounded-lg p-4 flex justify-between items-center"
              >
                <div>
                  <span className="font-medium text-slate-900">{s.companyName}</span>
                  <p className="text-sm text-slate-500">{s.user.email}</p>
                  {s.location && (
                    <p className="text-sm text-slate-500">{s.location}</p>
                  )}
                </div>
                <ApproveSupplierButton supplierId={s.id} action="approve" />
              </li>
            ))}
          </ul>
        )}
      </section>

      <section>
        <h2 className="text-lg font-semibold text-slate-800 mb-3">Verified suppliers</h2>
        {verified.length === 0 ? (
          <p className="text-slate-500 text-sm">No verified suppliers yet.</p>
        ) : (
          <ul className="space-y-3">
            {verified.map((s) => (
              <li
                key={s.id}
                className="bg-white border border-slate-200 rounded-lg p-4 flex justify-between items-center"
              >
                <div>
                  <span className="font-medium text-slate-900">{s.companyName}</span>
                  <p className="text-sm text-slate-500">{s.user.email}</p>
                </div>
                <ApproveSupplierButton supplierId={s.id} action="unverify" />
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
