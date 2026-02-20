import Link from "next/link";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/db";
import {
  Building2,
  Package,
  MessageSquare,
  ArrowRight,
  ShoppingBag,
  Shield,
  AlertCircle,
  BadgeCheck,
  ShoppingCart,
} from "lucide-react";

export default async function DashboardPage() {
  const session = await getSession();
  if (!session) return null;

  // Role-specific data
  if (session.role === "BUYER") {
    const [conversations, recentConversations] = await Promise.all([
      prisma.conversation.count({ where: { buyerId: session.id } }),
      prisma.conversation.findMany({
        where: { buyerId: session.id },
        include: {
          supplier: { select: { companyName: true } },
          messages: { orderBy: { createdAt: "desc" }, take: 1 },
        },
        orderBy: { updatedAt: "desc" },
        take: 5,
      }),
    ]);
    return (
      <div className="max-w-4xl">
        <div className="mb-8">
          <h1 className="font-display text-2xl font-bold text-slate-900">
            Buyer dashboard
          </h1>
          <p className="text-slate-600 mt-1">
            Welcome back, {session.name || session.email}.
          </p>
        </div>

        <section className="grid gap-4 sm:grid-cols-3 mb-10">
          <div className="card p-5">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-accent-100 p-3">
                <MessageSquare className="size-6 text-accent-600" strokeWidth={1.5} />
              </div>
              <div>
                <p className="text-2xl font-bold text-slate-900">{conversations}</p>
                <p className="text-sm text-slate-500">Conversations</p>
              </div>
            </div>
          </div>
          <Link href="/suppliers" className="card p-5 block group">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-slate-100 p-3 group-hover:bg-accent-100 transition-colors">
                <Building2 className="size-6 text-slate-600 group-hover:text-accent-600 transition-colors" strokeWidth={1.5} />
              </div>
              <div className="flex-1">
                <p className="font-semibold text-slate-900 group-hover:text-accent-600 transition-colors">Browse suppliers</p>
                <p className="text-sm text-slate-500">Find verified B2B suppliers</p>
              </div>
              <ArrowRight className="size-4 text-slate-400 group-hover:text-accent-600 shrink-0" />
            </div>
          </Link>
          <Link href="/products" className="card p-5 block group">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-slate-100 p-3 group-hover:bg-accent-100 transition-colors">
                <ShoppingBag className="size-6 text-slate-600 group-hover:text-accent-600 transition-colors" strokeWidth={1.5} />
              </div>
              <div className="flex-1">
                <p className="font-semibold text-slate-900 group-hover:text-accent-600 transition-colors">Browse products</p>
                <p className="text-sm text-slate-500">Search products by category</p>
              </div>
              <ArrowRight className="size-4 text-slate-400 group-hover:text-accent-600 shrink-0" />
            </div>
          </Link>
        </section>

        <section>
          <div className="flex justify-between items-center mb-4">
            <h2 className="font-semibold text-slate-900">Recent conversations</h2>
            {conversations > 0 && (
              <Link href="/messages" className="text-accent-600 text-sm font-medium hover:underline">
                View all
              </Link>
            )}
          </div>
          {recentConversations.length === 0 ? (
            <div className="card p-8 text-center text-slate-500">
              <MessageSquare className="size-10 mx-auto text-slate-300 mb-3" strokeWidth={1} />
              <p className="font-medium">No conversations yet</p>
              <p className="text-sm mt-1">Browse suppliers and click &quot;Message supplier&quot; to start.</p>
              <Link href="/suppliers" className="btn-primary inline-flex mt-4 text-sm">
                Browse suppliers
              </Link>
            </div>
          ) : (
            <ul className="space-y-2">
              {recentConversations.map((c) => {
                const last = c.messages[0];
                return (
                  <li key={c.id}>
                    <Link
                      href={`/messages/${c.id}`}
                      className="card p-4 flex justify-between items-center group"
                    >
                      <div>
                        <p className="font-medium text-slate-900 group-hover:text-accent-600 transition-colors">
                          {c.supplier.companyName}
                        </p>
                        {last && (
                          <p className="text-sm text-slate-500 mt-0.5 line-clamp-1">{last.body}</p>
                        )}
                      </div>
                      <ArrowRight className="size-4 text-slate-400 group-hover:text-accent-600 shrink-0" />
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      </div>
    );
  }

  if (session.role === "SUPPLIER") {
    const profile = await prisma.supplierProfile.findUnique({ where: { userId: session.id } });
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

    const [
      activeProductCount,
      newInquiryCount,
      conversationCount,
      ordersInProgress,
      recentInquiries,
      recentConversations,
      recentProducts,
    ] = await Promise.all([
      prisma.product.count({ where: { supplier: { userId: session.id }, status: "ACTIVE" } }),
      profile
        ? prisma.inquiry.count({
            where: { supplierId: profile.id, createdAt: { gte: sevenDaysAgo } },
          })
        : 0,
      profile ? prisma.conversation.count({ where: { supplierId: profile.id } }) : 0,
      profile
        ? prisma.order.count({
            where: {
              supplierId: profile.id,
              status: { in: ["PENDING", "CONFIRMED", "IN_FULFILLMENT", "SHIPPED"] },
            },
          })
        : 0,
      profile
        ? prisma.inquiry.findMany({
            where: { supplierId: profile.id },
            include: { buyer: { select: { name: true, email: true } }, product: { select: { name: true } } },
            orderBy: { updatedAt: "desc" },
            take: 5,
          })
        : [],
      profile
        ? prisma.conversation.findMany({
            where: { supplierId: profile.id },
            include: {
              buyer: { select: { name: true, email: true } },
              messages: { orderBy: { createdAt: "desc" }, take: 1 },
            },
            orderBy: { updatedAt: "desc" },
            take: 5,
          })
        : [],
      profile
        ? prisma.product.findMany({
            where: { supplierId: profile.id },
            orderBy: { updatedAt: "desc" },
            take: 3,
          })
        : [],
    ]);

    const profileFields = profile
      ? [
          profile.companyName,
          profile.description,
          profile.location,
          profile.industriesServed,
          profile.defaultMoq,
          profile.defaultLeadTime,
          profile.certifications,
          profile.website,
          profile.contactPhone,
        ]
      : [];
    const filledFields = profileFields.filter(Boolean).length;
    const profileCompleteness = profile ? Math.round((filledFields / 9) * 100) : 0;

    const verificationLabel = profile?.verified ? "Verified" : profile ? "Pending" : "Unverified";

    return (
      <div className="max-w-4xl">
        <div className="mb-8">
          <div className="flex flex-wrap items-center gap-3 mb-2">
            <h1 className="font-display text-2xl font-bold text-slate-900">
              Supplier portal
            </h1>
            <span
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium ${
                profile?.verified ? "bg-accent-100 text-accent-700" : "bg-amber-100 text-amber-700"
              }`}
            >
              {profile?.verified ? <BadgeCheck className="size-3.5" strokeWidth={2} /> : null}
              {verificationLabel}
            </span>
          </div>
          <p className="text-slate-600">
            Welcome back, {session.name || session.email}.
            {profile && ` · ${profile.companyName}`}
          </p>
          {profile && (
            <div className="mt-4">
              <div className="flex justify-between text-sm text-slate-600 mb-1">
                <span>Profile completeness</span>
                <span>{profileCompleteness}%</span>
              </div>
              <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                <div
                  className="h-full bg-accent-500 rounded-full transition-all duration-300"
                  style={{ width: `${profileCompleteness}%` }}
                />
              </div>
            </div>
          )}
        </div>

        {!profile && (
          <div className="card p-6 mb-8 border-accent-200 bg-accent-50/50 flex gap-4">
            <AlertCircle className="size-8 text-accent-600 shrink-0" strokeWidth={1.5} />
            <div>
              <h2 className="font-semibold text-slate-900">Complete your supplier profile</h2>
              <p className="text-slate-600 text-sm mt-1">
                Buyers can&apos;t find you until your profile is complete. Add your company details to get discovered.
              </p>
              <Link href="/dashboard/supplier-profile" className="btn-primary inline-flex mt-3 text-sm">
                Create profile
              </Link>
            </div>
          </div>
        )}

        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-8">
          <div className="card p-5">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-accent-100 p-3">
                <Package className="size-6 text-accent-600" strokeWidth={1.5} />
              </div>
              <div>
                <p className="text-2xl font-bold text-slate-900">{activeProductCount}</p>
                <p className="text-sm text-slate-500">Active products</p>
              </div>
            </div>
          </div>
          <div className="card p-5">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-slate-100 p-3">
                <MessageSquare className="size-6 text-slate-600" strokeWidth={1.5} />
              </div>
              <div>
                <p className="text-2xl font-bold text-slate-900">{newInquiryCount}</p>
                <p className="text-sm text-slate-500">New inquiries (7d)</p>
              </div>
            </div>
          </div>
          <div className="card p-5">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-slate-100 p-3">
                <MessageSquare className="size-6 text-slate-600" strokeWidth={1.5} />
              </div>
              <div>
                <p className="text-2xl font-bold text-slate-900">{conversationCount}</p>
                <p className="text-sm text-slate-500">Open conversations</p>
              </div>
            </div>
          </div>
          <div className="card p-5">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-slate-100 p-3">
                <ShoppingCart className="size-6 text-slate-600" strokeWidth={1.5} />
              </div>
              <div>
                <p className="text-2xl font-bold text-slate-900">{ordersInProgress}</p>
                <p className="text-sm text-slate-500">Orders in progress</p>
              </div>
            </div>
          </div>
        </section>

        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 mb-10">
          <Link href="/dashboard/products/new" className="card p-5 block group">
            <div className="flex items-center gap-4">
              <div className="rounded-xl bg-accent-100 p-3">
                <Package className="size-6 text-accent-600" strokeWidth={1.5} />
              </div>
              <div>
                <h2 className="font-semibold text-slate-900 group-hover:text-accent-600 transition-colors">Add product</h2>
                <p className="text-slate-600 text-sm mt-1">List a new product</p>
              </div>
              <ArrowRight className="size-4 text-slate-400 group-hover:text-accent-600 ml-auto shrink-0" />
            </div>
          </Link>
          {profileCompleteness < 100 && profile && (
            <Link href="/dashboard/supplier-profile" className="card p-5 block group">
              <div className="flex items-center gap-4">
                <div className="rounded-xl bg-amber-100 p-3">
                  <Building2 className="size-6 text-amber-600" strokeWidth={1.5} />
                </div>
                <div>
                  <h2 className="font-semibold text-slate-900 group-hover:text-accent-600 transition-colors">Complete profile</h2>
                  <p className="text-slate-600 text-sm mt-1">{100 - profileCompleteness}% remaining</p>
                </div>
                <ArrowRight className="size-4 text-slate-400 group-hover:text-accent-600 ml-auto shrink-0" />
              </div>
            </Link>
          )}
          {newInquiryCount > 0 && (
            <Link href="/dashboard/inquiries" className="card p-5 block group">
              <div className="flex items-center gap-4">
                <div className="rounded-xl bg-accent-100 p-3">
                  <MessageSquare className="size-6 text-accent-600" strokeWidth={1.5} />
                </div>
                <div>
                  <h2 className="font-semibold text-slate-900 group-hover:text-accent-600 transition-colors">View new inquiries</h2>
                  <p className="text-slate-600 text-sm mt-1">{newInquiryCount} to review</p>
                </div>
                <ArrowRight className="size-4 text-slate-400 group-hover:text-accent-600 ml-auto shrink-0" />
              </div>
            </Link>
          )}
        </section>

        <section className="grid gap-6 lg:grid-cols-2 mb-10">
          <div>
            <div className="flex justify-between items-center mb-4">
              <h2 className="font-semibold text-slate-900">Recent inquiries</h2>
              <Link href="/dashboard/inquiries" className="text-accent-600 text-sm font-medium hover:underline">
                View all
              </Link>
            </div>
            {recentInquiries.length === 0 ? (
              <div className="card p-8 text-center text-slate-500">
                <MessageSquare className="size-10 mx-auto text-slate-300 mb-3" strokeWidth={1} />
                <p className="font-medium">No inquiries yet</p>
                <p className="text-sm mt-1">Inquiries appear when buyers ask about your products.</p>
                <Link href="/dashboard/products" className="btn-secondary inline-flex mt-4 text-sm">Add products</Link>
              </div>
            ) : (
              <ul className="space-y-2">
                {recentInquiries.map((i) => (
                  <li key={i.id}>
                    <Link href={`/dashboard/inquiries/${i.id}`} className="card p-4 block group">
                      <p className="font-medium text-slate-900 group-hover:text-accent-600 transition-colors">{i.subject}</p>
                      <p className="text-sm text-slate-500 mt-0.5">
                        {i.buyer.name || i.buyer.email}
                        {i.product ? ` · ${i.product.name}` : ""}
                      </p>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <div>
            <div className="flex justify-between items-center mb-4">
              <h2 className="font-semibold text-slate-900">Recent messages</h2>
              {conversationCount > 0 && (
                <Link href="/messages" className="text-accent-600 text-sm font-medium hover:underline">
                  View all
                </Link>
              )}
            </div>
            {recentConversations.length === 0 ? (
              <div className="card p-8 text-center text-slate-500">
                <MessageSquare className="size-10 mx-auto text-slate-300 mb-3" strokeWidth={1} />
                <p className="font-medium">No messages yet</p>
                <p className="text-sm mt-1">Buyers message you from product or supplier pages.</p>
                <Link href="/dashboard/products" className="btn-secondary inline-flex mt-4 text-sm">List products</Link>
              </div>
            ) : (
              <ul className="space-y-2">
                {recentConversations.map((c) => {
                  const last = c.messages[0];
                  return (
                    <li key={c.id}>
                      <Link href={`/messages/${c.id}`} className="card p-4 flex justify-between items-center group">
                        <div>
                          <p className="font-medium text-slate-900 group-hover:text-accent-600 transition-colors">
                            {c.buyer.name || c.buyer.email}
                          </p>
                          {last && <p className="text-sm text-slate-500 mt-0.5 line-clamp-1">{last.body}</p>}
                        </div>
                        <ArrowRight className="size-4 text-slate-400 group-hover:text-accent-600 shrink-0" />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </section>

        <section>
          <div className="flex justify-between items-center mb-4">
            <h2 className="font-semibold text-slate-900">Recent products</h2>
            <Link href="/dashboard/products" className="text-accent-600 text-sm font-medium hover:underline">
              View all
            </Link>
          </div>
          {recentProducts.length === 0 ? (
            <div className="card p-8 text-center text-slate-500">
              <Package className="size-10 mx-auto text-slate-300 mb-3" strokeWidth={1} />
              <p className="font-medium">No products yet</p>
              <p className="text-sm mt-1">Add products to get discovered by buyers.</p>
              <Link href="/dashboard/products/new" className="btn-primary inline-flex mt-4 text-sm">Add product</Link>
            </div>
          ) : (
            <ul className="space-y-2">
              {recentProducts.map((p) => (
                <li key={p.id}>
                  <Link href={`/dashboard/products/${p.id}/edit`} className="card p-4 flex justify-between items-center group">
                    <span className="font-medium text-slate-900 group-hover:text-accent-600 transition-colors">{p.name}</span>
                    <ArrowRight className="size-4 text-slate-400 group-hover:text-accent-600 shrink-0" />
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    );
  }

  if (session.role === "ADMIN") {
    const [pendingCount, verifiedCount, userCount] = await Promise.all([
      prisma.supplierProfile.count({ where: { verified: false } }),
      prisma.supplierProfile.count({ where: { verified: true } }),
      prisma.user.count(),
    ]);

    return (
      <div className="max-w-4xl">
        <div className="mb-8">
          <h1 className="font-display text-2xl font-bold text-slate-900">
            Admin dashboard
          </h1>
          <p className="text-slate-600 mt-1">
            Welcome back, {session.name || session.email}.
          </p>
        </div>

        <section className="grid gap-4 sm:grid-cols-3 mb-10">
          <div className="card p-5">
            <div className="flex items-center gap-3">
              <div className={`rounded-xl p-3 ${pendingCount > 0 ? "bg-amber-100" : "bg-slate-100"}`}>
                <Shield className="size-6 text-amber-600" strokeWidth={1.5} />
              </div>
              <div>
                <p className="text-2xl font-bold text-slate-900">{pendingCount}</p>
                <p className="text-sm text-slate-500">Pending approvals</p>
              </div>
            </div>
          </div>
          <div className="card p-5">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-accent-100 p-3">
                <BadgeCheck className="size-6 text-accent-600" strokeWidth={1.5} />
              </div>
              <div>
                <p className="text-2xl font-bold text-slate-900">{verifiedCount}</p>
                <p className="text-sm text-slate-500">Verified suppliers</p>
              </div>
            </div>
          </div>
          <div className="card p-5">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-slate-100 p-3">
                <Building2 className="size-6 text-slate-600" strokeWidth={1.5} />
              </div>
              <div>
                <p className="text-2xl font-bold text-slate-900">{userCount}</p>
                <p className="text-sm text-slate-500">Total users</p>
              </div>
            </div>
          </div>
        </section>

        <section>
          <Link href="/dashboard/admin" className="card p-6 block group">
            <div className="flex items-center gap-4">
              <div className="rounded-xl bg-accent-100 p-3">
                <Shield className="size-6 text-accent-600" strokeWidth={1.5} />
              </div>
              <div>
                <h2 className="font-semibold text-slate-900 group-hover:text-accent-600 transition-colors">
                  Manage supplier approvals
                </h2>
                <p className="text-slate-600 text-sm mt-1">
                  {pendingCount > 0
                    ? `${pendingCount} supplier(s) awaiting approval`
                    : "All suppliers are approved"}
                </p>
              </div>
              <ArrowRight className="size-4 text-slate-400 group-hover:text-accent-600 ml-auto shrink-0" />
            </div>
          </Link>
        </section>
      </div>
    );
  }

  return null;
}
