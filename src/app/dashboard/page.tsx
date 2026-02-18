import Link from "next/link";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/db";

export default async function DashboardPage() {
  const session = await getSession();
  if (!session) return null;

  let stats = null;
  if (session.role === "SUPPLIER") {
    const [profile, products] = await Promise.all([
      prisma.supplierProfile.findUnique({ where: { userId: session.id } }),
      prisma.product.count({
        where: {
          supplier: { userId: session.id },
        },
      }),
    ]);
    stats = { hasProfile: !!profile, productCount: products };
  }
  if (session.role === "BUYER") {
    const conversations = await prisma.conversation.count({
      where: { buyerId: session.id },
    });
    stats = { conversations };
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-900 mb-2">Dashboard</h1>
      <p className="text-slate-600 mb-6">
        Welcome back, {session.name || session.email}.
      </p>

      <div className="grid gap-4 md:grid-cols-2 max-w-2xl">
        {session.role === "SUPPLIER" && stats && (
          <>
            <div className="bg-white border border-slate-200 rounded-lg p-4">
              <h2 className="font-medium text-slate-800">Supplier profile</h2>
              <p className="text-slate-600 text-sm mt-1">
                {stats.hasProfile ? "Profile completed" : "Complete your profile to get discovered."}
              </p>
              <Link
                href="/dashboard/supplier-profile"
                className="mt-2 inline-block text-slate-800 font-medium text-sm hover:underline"
              >
                {stats.hasProfile ? "Edit profile" : "Create profile"}
              </Link>
            </div>
            <div className="bg-white border border-slate-200 rounded-lg p-4">
              <h2 className="font-medium text-slate-800">Products</h2>
              <p className="text-slate-600 text-sm mt-1">{stats.productCount} listed</p>
              <Link
                href="/dashboard/products"
                className="mt-2 inline-block text-slate-800 font-medium text-sm hover:underline"
              >
                Manage products
              </Link>
            </div>
          </>
        )}
        {session.role === "BUYER" && stats && (
          <div className="bg-white border border-slate-200 rounded-lg p-4">
            <h2 className="font-medium text-slate-800">Conversations</h2>
            <p className="text-slate-600 text-sm mt-1">{stats.conversations} with suppliers</p>
            <Link
              href="/messages"
              className="mt-2 inline-block text-slate-800 font-medium text-sm hover:underline"
            >
              Open inbox
            </Link>
          </div>
        )}
      </div>

      <div className="mt-8">
        <Link
          href="/suppliers"
          className="text-slate-800 font-medium hover:underline"
        >
          Browse suppliers →
        </Link>
      </div>
    </div>
  );
}
